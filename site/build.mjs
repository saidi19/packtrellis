import fs from 'node:fs'
import {build} from 'esbuild'
import {create} from 'tar'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const out='_site'
fs.mkdirSync(out,{recursive:true})
for(const [source,target] of [
  ['assets/packtrellis.png','logo.png'],['site/diagram.svg','diagram.svg'],['site/site.css','site.css'],
  ['node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2','geist.woff2'],
  ['node_modules/@fontsource-variable/geist/LICENSE','font-license.txt'],['dist/NOTICE.txt','notices.txt']
]) fs.copyFileSync(source,join(out,target))
const options={bundle:true,minify:true,target:'es2022',outdir:out,platform:'browser',alias:{tar:'tar/core'}}
await build({...options,entryPoints:['site/app.mjs','site/worker.mjs']})
const read=f=>fs.readFileSync('site/'+f,'utf8')
for(const page of ['index','docs']) {
  const title=page==='index'?'PackTrellis — npm release planner':'Documentation | PackTrellis'
  const html=read('shell.html').replace('@title',title).replace('@body',read(page+'.html'))
  fs.writeFileSync(join(out,page+'.html'),html)
}
// Samples take the same browser path as user archives.
const temp=mkdtempSync(join(tmpdir(),'trellis-demo-'))
try{
 fs.mkdirSync(join(temp,'package'))
 const demo={
   core:{}, ui:{'@demo/core':'^1'}, icons:{'@demo/core':'^1'},
   app:{'@demo/ui':'^1','@demo/icons':'^1'}, leak:{'@demo/core':'workspace:*'},
   alpha:{'@demo/bravo':'^1'}, bravo:{'@demo/alpha':'^1'}
 }
 for(const [id,dependencies] of Object.entries(demo)){
   fs.writeFileSync(join(temp,'package/package.json'),JSON.stringify({name:'@demo/'+id,version:'1.0.0',dependencies}))
   await create({cwd:temp,file:join(out,id+'.tgz'),gzip:true,portable:true,noMtime:true},['package/package.json'])
 }
}finally{rmSync(temp,{recursive:true,force:true})}
