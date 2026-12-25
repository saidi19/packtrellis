import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import './build.mjs'

let result
globalThis.self={postMessage:r=>{result=r}}
await import('../_site/worker.js')
async function inspect(...ids){
 result=null
 const files=ids.map(id=>typeof id==='string'?new File([fs.readFileSync('_site/'+id+'.tgz')],id+'.tgz'):id)
 await self.onmessage({data:files})
 return result
}
test('playground reads actual gzip archives with registry access disabled',async()=>{
 const original=globalThis.fetch
 globalThis.fetch=()=>{throw Error('unexpected registry request')}
 try{
  const r=await inspect('app','ui','icons','core')
  assert.equal(r.status,'ready')
  assert.deepEqual(r.stages,[['@demo/core'],['@demo/ui','@demo/icons'],['@demo/app']])
  assert.equal((await inspect('app')).status,'review')
 }finally{globalThis.fetch=original}
})
test('playground flags leaks and identifies cycles',async()=>{
 const leak=await inspect('core','leak')
 assert.equal(leak.status,'blocked')
 assert.equal(leak.checks[0].status,'workspace-leak')
 const cycle=await inspect('alpha','bravo')
 assert.equal(cycle.order,null)
 assert.equal(cycle.cycles.length,1)
})
test('playground rejects invalid files, duplicates and oversized archives',async()=>{
 assert.match((await inspect('core','core')).error,/Duplicate/)
 assert.ok((await inspect(new File(['bad archive'],'bad.tgz'))).error)
 assert.match((await inspect({name:'large.tgz',size:51*1024**2})).error,/exceeds/)
 assert.match((await inspect(new File(['file'],'text.txt'))).error,/tgz/)
})
test('local pages link to built content and use relative paths',()=>{
 for(const name of ['index.html','docs.html']){
  const page=fs.readFileSync('_site/'+name,'utf8')
  for(const [,ref] of page.matchAll(/(?:href|src)="([^"]+)"/g)){
   if(ref.startsWith('https://'))continue
   const [path,fragment]=ref.split('#')
   assert(!path.startsWith('/'))
   const dest=path==='./'?'index.html':path||name
   assert(fs.existsSync('_site/'+dest),ref)
   if(fragment)assert(fs.readFileSync('_site/'+dest,'utf8').includes('id="'+fragment+'"'),ref)
  }
 }
})
