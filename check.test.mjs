import test from 'node:test'
import assert from 'node:assert/strict'
import {check,lookup,manifest} from './check.mjs'
import {create} from 'tar'
import {mkdtempSync,writeFileSync,mkdirSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const pkg=(name,dependencies={})=>({name,version:'1.0.0',dependencies})
const root=pkg('root',{lib:'^1.0.0'})
const lib=pkg('lib')
const at='2025-01-01T00:00:00Z'
const future=new Map([['lib',{'1.0.0':'2025-01-01T00:00:20Z'}]])
test('registry lookup keeps each package name in one URL segment',async t=>{
 const fetchMock=t.mock.method(globalThis,'fetch',async url=>{
   const name=decodeURIComponent(new URL(url).pathname.slice(1))
   return Response.json({name,versions:{'1.0.0':{}},time:{'1.0.0':at}})
 })
 for(const name of ['lib','@demo/core']) {
   assert.deepEqual(await lookup(name),{'1.0.0':at})
 }
 assert.deepEqual(fetchMock.mock.calls.map(call=>call.arguments[0]),[
   'https://registry.npmjs.org/lib','https://registry.npmjs.org/@demo%2fcore'
 ])
})
test('registry lookup rejects extra path segments before fetching',async t=>{
 const fetchMock=t.mock.method(globalThis,'fetch',()=>assert.fail('unexpected request'))
 await assert.rejects(lookup('@demo/core/extra'),/Invalid registry name/)
 assert.equal(fetchMock.mock.callCount(),0)
})
test('topologically sorts a chain',()=>{
 assert.deepEqual(check([root,pkg('lib',{base:'1.x'}),pkg('base')]).order,['base','lib','root'])
})
test('cycle has no order',()=>{
 const r=check([root,pkg('lib',{root:'*'})])
 assert.equal(r.order,null)
 assert.deepEqual(r.cycles,[['root','lib','root']])
})
test('duplicates fail',()=>assert.throws(()=>check([root,root])))
test('workspace syntax blocks even inside a batch',()=>assert.equal(check([pkg('a',{lib:'workspace:*'}),lib]).status,'blocked'))
test('exclude dev, peer, optional and bundled',()=>{
 const dep={x:'workspace:*'}
 for(const extra of [{optionalDependencies:dep},{bundledDependencies:['x']},{bundleDependencies:true}])
   assert.equal(check([{...pkg('a',dep),...extra}]).checks.length,0)
 assert.equal(check([{...lib,peerDependencies:dep,devDependencies:dep}]).checks.length,0)
})
test('optional override warns without blocking',()=>{
 const r=check([{...root,optionalDependencies:root.dependencies}],future,at)
 assert.equal(r.status,'ready')
 assert.equal(r.notices[0].status,'optional-later')
})
test('publication cutoff',()=>{
 assert.equal(check([root],future,at).status,'review')
 assert.equal(check([root],future,'2025-01-01T00:00:20Z').status,'ready')
 assert.equal(check([root,lib],future,at).checks[0].status,'batch')
})
test('unverified is not ready',()=>assert.equal(check([root]).status,'review'))
test('incompatible local version',()=>assert.equal(check([root,{...lib,version:'2.0.0'}]).checks[0].status,'batch-mismatch'))
test('prerelease excluded by default',()=>assert.equal(check([root],new Map([['lib',{'1.1.0-beta.1':at}]])).checks[0].status,'no-match'))
test('unsupported specs need review',()=>assert.equal(check([pkg('a',{b:'file:../b'})]).status,'review'))
test('reads tarball without executing scripts and rejects missing manifest',async t=>{
 const cwd=mkdtempSync(join(tmpdir(),'release-check-'))
 t.after(()=>rmSync(cwd,{recursive:true,force:true}))
 mkdirSync(join(cwd,'package'))
 const opts={cwd,file:join(cwd,'test.tgz'),gzip:true}
 await create(opts,['package'])
 await assert.rejects(manifest(opts.file))
 writeFileSync(join(cwd,'package/package.json'),JSON.stringify({...lib,scripts:{install:'exit 1'}}))
 await create(opts,['package'])
 assert.equal((await manifest(opts.file)).name,'lib')
})
test('supports a single nonstandard archive root and rejects competing roots',async t=>{
 const cwd=mkdtempSync(join(tmpdir(),'release-root-'))
 t.after(()=>rmSync(cwd,{recursive:true,force:true}))
 const opts={cwd,file:join(cwd,'types.tgz'),gzip:true}
 for(const dir of ['node','package']){
   mkdirSync(join(cwd,dir))
   writeFileSync(join(cwd,dir,'package.json'),JSON.stringify(lib))
 }
 await create(opts,['node'])
 assert.deepEqual(await manifest(opts.file),lib)
 await create(opts,['node','package'])
 await assert.rejects(manifest(opts.file))
})
