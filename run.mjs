import {setTimeout as wait} from 'node:timers/promises'
import {manifest,check,lookup,resolveSpec,direct} from './check.mjs'

function bounded(value,limit,label) {
  if (!/^\d+$/.test(String(value)) || Number(value)>limit) throw Error(label+' must be 0..'+limit)
  return Number(value)
}

export async function evaluate(packages,options={},fetchTimes=lookup,sleep=wait) {
  const retries=bounded(options.retries??0,10,'retries')
  const delay=bounded(options.delay??10,300,'delay')
  if (options.at!==undefined && retries) throw Error('Cannot retry a fixed historical cutoff')
  const permitted=new Set(options.allow)
  const history=new Map()
  const initial=check(packages,history,options.at)
  const wanted=new Set()
  for(const p of packages) for(const [name,spec] of direct(p)) {
    const target=resolveSpec(name,spec)?.target
    if(target && permitted.has(target)) wanted.add(target)
  }
  for(const p of packages) for(const [name,spec] of Object.entries(p.optionalDependencies??{})){
    const target=resolveSpec(name,spec)?.target
    if(Object.hasOwn(p.dependencies??{},name)&&target&&permitted.has(target)) wanted.add(target)
  }
  let pending=[...wanted]
  let result=initial
  const attempts=[]
  for(let round=0;pending.length && round<=retries;round++){
    if(round) await sleep(delay*1000)
    const failed=[]
    const queue=[...pending]
    async function worker(){
      while(queue.length){
        const name=queue.shift()
        try {history.set(name,await fetchTimes(name))}
        catch {failed.push(name)}
      }
    }
    await Promise.all(Array.from({length:Math.min(4,pending.length)},worker))
    result=check(packages,history,options.at)
    attempts.push({queried:pending,failed:failed.sort(),status:result.status})
    if(result.status!=='review') break
    pending=[...new Set(result.checks.filter(c=>['unchecked','no-match','published-later','batch-mismatch'].includes(c.status))
      .map(c=>c.target??c.name).filter(name=>wanted.has(name)))]
  }
  return {...result,attempts}
}

export async function run(files,options) {
  if(!files.length) throw Error('At least one .tgz path is required')
  const packages=[]
  for(const file of files) packages.push(await manifest(file))
  const result=await evaluate(packages,options)
  result.files=Object.fromEntries(packages.map((p,i)=>[p.name,files[i]]))
  return result
}

export function exitCode(result,strict) {
  return result.status==='blocked'?1:result.status==='review'&&strict?2:0
}
