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
 for(const name of fs.readdirSync('_site').filter(n=>n.endsWith('.html'))){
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
test('version example compares the real packed version to the requested range',async()=>{
 const result=await inspect('core','next')
 assert.equal(result.checks[0].status,'batch-mismatch')
 assert.equal(result.checks[0].spec,'^2')
})

test('each guide is discoverable with its own title, description and canonical URL', () => {
  const read = name => fs.readFileSync('_site/' + name, 'utf8');
  const sitemap = read('sitemap.xml');
  const titles = new Set(), descriptions = new Set();
  const pages = ['index', 'docs', 'workspace-protocol', 'publish-order', 'version-mismatch'];
  assert.equal(sitemap.match(/<loc>/g).length, pages.length);
  for (const page of pages) {
    const body = read(page + '.html');
    const url = 'https://saidi19.github.io/packtrellis/' + (page === 'index' ? '' : page + '.html');
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'));
    assert.ok(body.includes('rel="canonical" href="' + url + '"'));
    assert.ok(body.includes('property="og:url" content="' + url + '"'));
    assert.ok(read('index.html').includes('href="' + (page === 'index' ? './' : page + '.html') + '"'));
    assert.doesNotMatch(body, /@(url|description|title|body)\b/);
    titles.add(body.match(/<title>([^<]+)</)[1]);
    descriptions.add(body.match(/name="description" content="([^"]+)"/)[1]);
  }
  assert.equal(titles.size, pages.length);
  assert.equal(descriptions.size, pages.length);
});
