import {entries} from 'tar'
import semver from 'semver'
const MiB=1024**2
export async function readArchive(file) {
  if(!/\.tgz$/i.test(file.name)) throw Error('Choose an npm .tgz archive.')
  if(file.size>50*MiB) throw Error('This archive exceeds 50 MiB. Use the CLI for larger packages.')
  let count=0, bytes=0, root, pkg
  const stream=file.stream().pipeThrough(new DecompressionStream('gzip')).pipeThrough(new TransformStream({
    transform(chunk,controller){
      bytes+=chunk.byteLength
      if(bytes>200*MiB) throw Error('Archive exceeds 200 MiB unpacked.')
      controller.enqueue(chunk)
    }
  }))
  for await(const entry of entries(stream,{strict:true})){
    if(++count>50000) throw Error('Too many archive entries.')
    const path=entry.path.replace(/^\.\//,'')
    if(!path) continue
    root??=path.split('/')[0]
    if(!root || root==='.' || root==='..' || path.split('/')[0]!==root) throw Error('Expected a single package folder.')
    if(path!==root+'/package.json') continue
    if(pkg!==undefined || entry.type!=='File' || entry.size>MiB) throw Error('Expected one regular package.json up to 1 MiB.')
    pkg=JSON.parse(await entry.text())
  }
  if(typeof pkg?.name!=='string'||!pkg.name.trim()||pkg.name.length>214||!semver.valid(pkg.version)) throw Error('Missing package.json or invalid package name or version.')
  for(const key of ['dependencies','optionalDependencies']){
    const deps=pkg[key]
    if(deps===undefined)continue
    if(!deps||typeof deps!=='object'||Array.isArray(deps)||Object.entries(deps).some(([k,v])=>!k||k.length>214||typeof v!=='string'||v.length>512)) throw Error('Invalid '+key+' in package.json.')
  }
  return pkg
}
