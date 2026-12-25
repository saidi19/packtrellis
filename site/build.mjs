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
const base='https://saidi19.github.io/packtrellis/'
const pages=[
  ['index','npm tarball checker and release planner','Inspect npm tarballs in your browser, catch workspace references and plan a dependency-first release.'],
  ['docs','CLI and GitHub Action reference','Check local archives in CI, opt into public registry lookups and interpret exit codes and JSON reports.'],
  ['workspace-protocol','Fix workspace:* in a packed npm dependency','Diagnose an unsupported workspace protocol in the shipped package.json and check the replacement range before publishing.'],
  ['publish-order','Find the npm publish order in a monorepo','Use packed dependencies to split a release into stages and identify circular dependencies before publishing.'],
  ['version-mismatch','Resolve an npm dependency version mismatch','Compare a required semver range with a local tarball, distinguish missing evidence from a conflict and test a corrected batch.']
]
const locations=[]
for(const [page,heading,description] of pages) {
  const url=base+(page==='index'?'':page+'.html')
  const html=read('shell.html').replaceAll('@title',heading+' | PackTrellis')
    .replaceAll('@description',description).replaceAll('@url',url)
    .replace('@body',read(page+'.html'))
  fs.writeFileSync(join(out,page+'.html'),html)
  locations.push('  <url><loc>'+url+'</loc></url>')
}
fs.writeFileSync(join(out,'sitemap.xml'),[
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...locations,'</urlset>',''
].join('\n'))
// Samples take the same browser path as user archives.
const temp=mkdtempSync(join(tmpdir(),'trellis-demo-'))
try{
 fs.mkdirSync(join(temp,'package'))
 const demo={
   core:{}, ui:{'@demo/core':'^1'}, icons:{'@demo/core':'^1'},
   app:{'@demo/ui':'^1','@demo/icons':'^1'}, leak:{'@demo/core':'workspace:*'},
   next:{'@demo/core':'^2'}, alpha:{'@demo/bravo':'^1'}, bravo:{'@demo/alpha':'^1'}
 }
 for(const [id,dependencies] of Object.entries(demo)){
   fs.writeFileSync(join(temp,'package/package.json'),JSON.stringify({name:'@demo/'+id,version:'1.0.0',dependencies}))
   await create({cwd:temp,file:join(out,id+'.tgz'),gzip:true,portable:true,noMtime:true},['package/package.json'])
 }
}finally{rmSync(temp,{recursive:true,force:true})}
