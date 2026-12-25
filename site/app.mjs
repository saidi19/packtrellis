const $=s=>document.querySelector(s)
const node=(tag,text,cls)=>{
 const n=document.createElement(tag)
 if(text!=null)n.textContent=text
 if(cls)n.className=cls
 return n
}
function theme(dark){
 document.documentElement.dataset.theme=dark?'dark':'light'
 $('#theme use').setAttribute('href',dark?'#sun':'#moon')
 $('#theme').setAttribute('aria-pressed',String(dark))
}
try{theme(localStorage.getItem('theme')==='dark')}catch{theme(false)}
$('#theme').onclick=()=>{
 const dark=document.documentElement.dataset.theme!=='dark'
 theme(dark)
 try{localStorage.setItem('theme',dark?'dark':'light')}catch{}
}
const closeMenu=()=>{$('#toggle').setAttribute('aria-expanded','false'); $('#nav').classList.remove('open')}
$('#toggle').onclick=()=>$('#toggle').setAttribute('aria-expanded',String($('#nav').classList.toggle('open')))
$('#nav').onclick=closeMenu
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()})
document.querySelectorAll('pre').forEach(p=>{
 const button=node('button','Copy')
 button.dataset.copy=p.textContent.trim()
 p.before(button)
})
for(const button of document.querySelectorAll('[data-copy]')){
 button.onclick=async()=>{
  const tip=node('span','Copied','tip')
  try{await navigator.clipboard.writeText(button.dataset.copy)}
  catch{tip.textContent='Select text to copy'}
  button.append(tip)
  setTimeout(()=>tip.remove(),1600)
 }
}

const svg=(tag,attrs)=>{
 const el=document.createElementNS('http://www.w3.org/2000/svg',tag)
 for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value)
 return el
}
function graph(result){
 const {stages,packages,checks,cycles}=result
 const groups=stages.length?stages:packages.map(p=>[p.name])
 const positions=new Map()
 const rows=Math.max(...groups.map(x=>x.length))
 const width=groups.length*218-28,height=rows*78+(cycles.length?90:16)
 const g=svg('svg',{width,height,viewBox:'0 0 '+width+' '+height,role:'img','aria-label':'Dependency graph. Arrows point from a required package to its consumer.'})
 const marker=svg('marker',{id:'tip',markerWidth:7,markerHeight:7,refX:6,refY:3,orient:'auto'})
 marker.append(svg('path',{d:'M0 0L6 3L0 6Z',fill:'var(--accent)'}))
 g.append(marker)
 groups.forEach((layer,i)=>layer.forEach((name,j)=>positions.set(name,[12+i*218,(rows-layer.length)*39+j*78+height/2-rows*39+39])))
 const seen=new Set()
 for(const c of checks.filter(c=>c.status==='batch')){
   const start=c.target??c.name,key=JSON.stringify([start,c.from])
   if(seen.has(key))continue
   seen.add(key)
   const [x,y]=positions.get(start),[a,b]=positions.get(c.from)
   let d='M'+(x+166)+' '+y+' C'+(x+194)+' '+y+' '+(a-28)+' '+b+' '+(a-2)+' '+b
   if(a<x||a===x||a>x+218){
     const rail=a<=x?height-8:7
     d='M'+(x+110)+' '+(y+(a<=x?26:-26))+' V'+rail+' H'+(a+50)+' V'+(b+(a<=x?28:-28))
   }
   g.append(svg('path',{d,stroke:'var(--accent)','stroke-width':2,fill:'none','marker-end':'url(#tip)'}))
 }
 for(const {name,version} of packages){
   const [x,y]=positions.get(name)
   const box=svg('g',{})
   const title=svg('title',{});title.textContent=name+'@'+version
   box.append(title,svg('rect',{x,y:y-26,width:166,height:52,rx:10,fill:'var(--surface)',stroke:'var(--line)'}))
   for(const [v,dy,color] of [[name,-2,'var(--ink)'],[version,15,'var(--muted)']]){
     const t=svg('text',{x:x+83,y:y+dy,'text-anchor':'middle','font-size':12,fill:color})
     t.textContent=v.length>20?v.slice(0,8)+'…'+v.slice(-10):v
     box.append(t)
   }
   g.append(box)
 }
 const frame=node('div',null,'frame')
 frame.tabIndex=0
 frame.append(g)
 return frame
}

const advice={
 'workspace-leak':'Replace the workspace reference with a published version range, or pack with a tool that rewrites it. Inspect the new tarball.',
 'batch-mismatch':'The selected package version does not match this range. Add a matching archive or verify an existing release with the CLI.',
 unchecked:'No matching archive was provided. Add it here or allow the public target in the CLI. This does not mean the package is missing from npm.',
 unsupported:'Use a semver range or an npm alias with an explicit version range. Check other protocols manually.',
 batch:'A matching package is in this batch.'
}
const output=$('#results')
function show(result){
 const {status,cycles,checks,packages,stages}=result
 const line=node('div',null,'section-head')
 const clear=node('button','Clear','button')
 clear.onclick=reset
 const title=node('h3','Release plan')
 title.append(' ',node('span',status,'badge '+status))
 line.append(title,clear)
 output.append(line,node('p',packages.length+' package'+(packages.length===1?'':'s')+' · '+checks.length+' direct '+(checks.length===1?'dependency':'dependencies')+' · Offline check'))
 const guides=new Map()
 if(cycles.length)guides.set('publish-order','Trace the cycle')
 if(checks.some(c=>c.status==='workspace-leak'))guides.set('workspace-protocol','Check the packed manifest')
 if(checks.some(c=>c.status==='batch-mismatch'))guides.set('version-mismatch','Compare versions')
 const issues=checks.filter(c=>c.status!=='batch')
 for(const cycle of cycles)output.append(node('p','Cycle: '+cycle.join(' → ')+'. Break the circular dependency or check for a compatible published version with the CLI.','issue'))
 if(issues.length)output.append(node('h4','What to check'))
 for(const c of issues){
   const item=node('div',null,'issue')
   item.append(node('strong',c.from+' → '+c.name+' ('+c.spec+')'),node('p',advice[c.status]))
   output.append(item)
 }
 for(const [page,label] of guides){
   const link=node('a',label+' →','help-link')
   link.href=page+'.html'
   output.append(link)
 }
 if(stages.length){
   output.append(node('h4',status==='ready'?'Publish order':'Provisional order · resolve issues first'))
   const list=node('ol')
   for(const stage of stages)list.append(node('li',stage.join(' + ')))
   output.append(list)
 }
 output.append(node('h4','Dependency graph'),node('p','Arrows point from a matching dependency to its consumer. Only packages in this batch appear here.'),graph(result))
 const details=node('details')
 details.append(node('summary','Package versions and direct dependencies'))
 for(const p of packages){
   details.append(node('h4',p.name+'@'+p.version))
   const deps=checks.filter(c=>c.from===p.name)
   if(!deps.length)details.append(node('p','No required direct dependencies.'))
   for(const c of deps)details.append(node('p',c.name+' · '+c.spec+' · '+c.status))
 }
 const download=node('button','Download JSON','button')
 download.onclick=()=>{
   const a=node('a')
   a.href=URL.createObjectURL(new Blob([JSON.stringify(result,null,2)],{type:'application/json'}))
   a.download='packtrellis-report.json'
   a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 }
 output.append(details,download)
 output.hidden=false
 output.focus({preventScroll:true})
 output.scrollIntoView({block:'start'})
}

let job=0,worker,timer
function reset(){
 job++
 worker?.terminate()
 clearTimeout(timer)
 output.hidden=true
 output.replaceChildren()
 $('#message').textContent=''
 for(const b of document.querySelectorAll('[data-sample]'))b.removeAttribute('aria-pressed')
}
async function inspect(files,sample){
 reset()
 const id=job
 const message=$('#message')
 const fail=e=>{if(id===job){reset();message.textContent=e;message.scrollIntoView({block:'nearest'})}}
 message.textContent='Reading archives locally…'
 try{
  if(sample){
    sample.setAttribute('aria-pressed','true')
    files=await Promise.all(sample.dataset.sample.split(' ').map(async name=>{
      const res=await fetch(name+'.tgz')
      if(!res.ok)throw Error('Example unavailable. Try reloading the page.')
      return new File([await res.blob()],name+'.tgz')
    }))
  }
  if(job!==id)return
  if(!files.length||files.length>20)throw Error('Choose between 1 and 20 .tgz files.')
  worker=new Worker('worker.js')
  timer=setTimeout(()=>fail('Check timed out. Try a smaller batch or the CLI.'),30000)
  worker.onerror=()=>fail('Could not run the check. Reload or use the CLI.')
  worker.onmessage=({data})=>{
    if(id!==job)return
    clearTimeout(timer)
    worker.terminate()
    if(data.error)return fail(data.error)
    message.textContent=''
    show(data)
  }
  worker.postMessage(files)
 }catch(e){fail(e.message)}
}
if(output){
 const drop=$('#drop'),input=$('#files')
 $('#choose').onclick=$('#browse').onclick=()=>input.click()
 input.onchange=()=>{if(input.files.length)inspect([...input.files]); input.value=''}
 for(const b of document.querySelectorAll('[data-sample]'))b.onclick=()=>inspect([],b)
 // Only known sample buttons can supply archive names.
 const runExample=()=>{
   const sample=document.getElementById(location.hash.slice(1))
   if(sample?.hasAttribute('data-sample'))inspect([],sample)
 }
 window.addEventListener('hashchange',runExample)
 runExample()
 window.ondragover=e=>e.preventDefault()
 window.ondrop=e=>e.preventDefault()
 drop.ondragover=e=>{e.preventDefault(); drop.classList.add('over')}
 drop.ondragleave=()=>drop.classList.remove('over')
 drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');inspect([...e.dataTransfer.files])}
}
