import {parseArgs} from 'node:util'
import {run,exitCode} from './run.mjs'
try {
  const {positionals:files,values}=parseArgs({allowPositionals:true,options:{
    allow:{type:'string',multiple:true,default:[]},at:{type:'string'},strict:{type:'boolean'},
    retries:{type:'string'},delay:{type:'string'},json:{type:'boolean'},help:{type:'boolean'}
  }})
  if (!files.length || values.help) {
    console.log('packtrellis [--allow PUBLIC_TARGET ...] [--at ISO_DATE | --retries N --delay SECONDS] [--strict] [--json] FILE.tgz ...')
    process.exitCode=values.help?0:2
  } else {
    const result=await run(files,values)
    if(values.json) console.log(JSON.stringify(result,null,2))
    else {
      console.log(result.status.toUpperCase(),result.stages.map(s=>s.join(' + ')).join(' → ')||'No acyclic order')
      for(const a of result.attempts) console.log('Registry round:',a.queried.length,'requested,',a.failed.length,'failed,',a.status)
      for(const c of result.cycles) console.log('Cycle:',c.join(' → '))
      for(const c of [...result.checks,...result.notices]) if(c.status!=='available')
        console.log(result.files[c.from],c.name,c.spec,c.status,c.firstPublished??'')
    }
    process.exitCode=exitCode(result,values.strict)
  }
} catch(e) { console.error(e.message); process.exitCode=2 }
