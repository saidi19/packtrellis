import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readFileSync,writeFileSync,mkdirSync,rmSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {tmpdir} from 'node:os'
import {spawnSync} from 'node:child_process'
import {create} from 'tar'
import {parse} from 'yaml'
import {check,resolveSpec} from './check.mjs'
import {evaluate} from './run.mjs'
const pkg=(name,dependencies={})=>({name,version:'1.0.0',dependencies})
const app=pkg('app',{ui:'npm:@org/core@^1',util:'^1'})
const lib=pkg('@org/core')
const helper=pkg('util')
const released={'1.0.0':'2020-01-01T00:00:00Z'}
test('aliases use scoped and unscoped targets',()=>{
 assert.deepEqual(resolveSpec('alias','npm:lib@1.x'),{target:'lib',range:'1.x'})
 assert.deepEqual(resolveSpec('alias','npm:@org/core@^1'),{target:'@org/core',range:'^1'})
 for(const spec of ['npm:foo@latest','npm:foo@','npm:../bad@1','npm:foo@npm:bar@1']) assert.equal(resolveSpec('alias',spec),null)
})
test('parallel stages use actual names and dependencies first',()=>{
 const plan=check([app,helper,lib,pkg('web',{app:'*'})])
 assert.deepEqual(plan.stages,[['@org/core','util'],['app'],['web']])
 assert.equal(plan.status,'ready')
})
test('alias cycles cannot produce an order',()=>{
 const result=check([app,helper,pkg('@org/core',{a:'npm:app@1'})])
 assert.deepEqual(result.stages,[])
 assert.equal(result.order,null)
})
test('allowing local alias never sends real name',async()=>{
 const seen=[]
 const result=await evaluate([app],{allow:['ui']},async n=>seen.push(n))
 assert.equal(result.status,'review')
 assert.deepEqual(seen,[])
})
test('only unresolved permitted targets retry',async()=>{
 const seen=[],delays=[]
 const result=await evaluate([app],{allow:['util','@org/core'],retries:3,delay:4},async n=>{
  seen.push(n)
  if(n==='@org/core'&&!delays.length) throw Error('offline')
  return released
 },async ms=>delays.push(ms))
 assert.deepEqual(seen,['@org/core','util','@org/core'])
 assert.deepEqual(delays,[4000])
 assert.equal(result.status,'ready')
})
test('persistent failure is bounded and stays unresolved',async()=>{
 const result=await evaluate([app],{allow:['util'],retries:2,delay:0},async()=>({}))
 assert.equal(result.attempts.length,3)
 assert.equal(result.status,'review')
})
test('workspace leaks do not trigger retries',async()=>{
 const result=await evaluate([pkg('x',{y:'workspace:*',util:'1'})],{allow:['util'],retries:2},async()=>({}))
 assert.equal(result.attempts.length,1)
 assert.equal(result.status,'blocked')
})
test('reject invalid retry options',async()=>{
 for(const options of [{retries:11},{delay:-1},{retries:1,at:'2026-01-01'}]) await assert.rejects(evaluate([app],options))
})
test('action and CI workflow parse, bundle runs outside source tree',async t=>{
 const action=parse(readFileSync('action.yml','utf8'))
 assert.equal(action.runs.using,'node24')
 assert.equal(parse(readFileSync('.github/workflows/test.yml','utf8')).jobs.test.steps.some(s=>s.uses==='./'),true)
 const cwd=mkdtempSync(join(tmpdir(),'action-test-'))
 t.after(()=>rmSync(cwd,{recursive:true,force:true}))
 mkdirSync(join(cwd,'package'))
 for(const [file,p] of Object.entries({app,lib,helper,bad:pkg('bad',{a:'workspace:*'})})){
  writeFileSync(join(cwd,'package/package.json'),JSON.stringify(p))
  await create({cwd,file:join(cwd,file+'.tgz'),gzip:true},['package'])
 }
 const output=join(cwd,'out')
 function run(files,strict='true'){
  writeFileSync(output,'')
  const p=spawnSync(process.execPath,[resolve(action.runs.main)],{cwd,encoding:'utf8',env:{
    GITHUB_WORKSPACE:cwd,GITHUB_OUTPUT:output,INPUT_FILES:files,INPUT_STRICT:strict
  }})
  return {code:p.status,out:readFileSync(output,'utf8')}
 }
 const good=run('app.tgz\nlib.tgz\nhelper.tgz')
 assert.equal(good.code,0)
 assert.match(good.out,/status=ready/)
 assert.ok(good.out.includes('stages=[["@org/core","util"],["app"]]'))
 assert.equal(run('bad.tgz','false').code,1)
 assert.equal(run('app.tgz').code,2)
 assert.equal(run('app.tgz','false').code,0)
 assert.equal(run('../escape.tgz').code,2)
})
