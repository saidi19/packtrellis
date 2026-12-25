import {appendFileSync,realpathSync,statSync} from 'node:fs'
import {isAbsolute,relative,resolve,sep} from 'node:path'
import {run,exitCode} from './run.mjs'

const lines=key=>(process.env['INPUT_'+key]??'').split(/\r?\n/).map(s=>s.trim()).filter(Boolean)
const safe=value=>JSON.stringify(value).replaceAll('##[','##\\u005b')
async function main(){
  const root=realpathSync(process.env.GITHUB_WORKSPACE)
  const files=lines('FILES').map(path=>{
    if(isAbsolute(path)||!path.endsWith('.tgz')) throw Error('Expected relative .tgz paths')
    const file=realpathSync(resolve(root,path))
    const rel=relative(root,file)
    if(isAbsolute(rel)||rel.split(sep)[0]==='..'||!statSync(file).isFile()) throw Error('Expected files inside the workspace')
    return file
  })
  const strict=process.env.INPUT_STRICT??'true'
  if(!['true','false'].includes(strict)) throw Error('strict must be true or false')
  const result=await run(files,{allow:lines('ALLOW'),retries:process.env.INPUT_RETRIES,delay:process.env.INPUT_DELAY})
  const output={status:result.status,order:JSON.stringify(result.order),stages:JSON.stringify(result.stages),rounds:result.attempts.length}
  for(const [name,value] of Object.entries(output)) appendFileSync(process.env.GITHUB_OUTPUT,name+'='+value+'\n')
  console.log('Release checks',safe(output))
  for(const a of result.attempts) console.log('Registry check',safe(a))
  for(const cycle of result.cycles) console.log('Cycle',safe(cycle))
  for(const c of [...result.checks,...result.notices]) if(c.status!=='available') console.log('Dependency',safe(c))
  process.exitCode=exitCode(result,strict==='true')
}
main().catch(e=>{ console.error('Release check failed',safe(e.message));process.exitCode=2 })
