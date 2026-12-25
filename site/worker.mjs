import {readArchive} from './archive.mjs'
import {check,direct} from '../check.mjs'
self.onmessage=async({data:files})=>{
 let current=''
 try{
   const packages=[]
   let total=0
   for(const file of files){
     current=file.name
     const pkg=await readArchive(file)
     if(packages.some(p=>p.name===pkg.name)) throw Error('Duplicate package. Choose one archive per package name.')
     total+=direct(pkg).length
     if(total>1500) throw Error('Use the CLI for more than 1,500 dependencies.')
     packages.push(pkg)
   }
   current=''
   self.postMessage({packages:packages.map(({name,version})=>({name,version})),...check(packages)})
 }catch(error){
   self.postMessage({error:(current?current+' — ':'')+String(error.message).slice(0,220)})
 }
}
