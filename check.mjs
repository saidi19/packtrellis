import {list} from 'tar'
import semver from 'semver'

export async function manifest(file) {
  const entries = [], roots = new Set()
  await list({file, strict:true, async onEntry(entry) {
    const path = entry.path.replace(/^\.\//,'')
    if (!path) return
    const root = path.split('/')[0]
    roots.add(root)
    if (root === '.' || root === '..' || !root || path !== root+'/package.json') return
    const chunks = []
    entries.push(chunks)
    if (entry.type === 'File' && entry.size <= 1024*1024)
      chunks.push(Buffer.from(await entry.text()))
  }})
  if (roots.size !== 1 || entries.length !== 1 || !entries[0].length) throw Error('Expected one regular top-level folder/package.json up to 1 MiB in '+file)
  const pkg = JSON.parse(Buffer.concat(entries[0]).toString())
  if (!pkg || typeof pkg.name !== 'string' || !pkg.name || !semver.valid(pkg.version))
    throw Error('Invalid package name or version in '+file)
  return pkg
}

export function direct(pkg) {
  const bundled = pkg.bundleDependencies ?? pkg.bundledDependencies
  if (bundled === true) return []
  return Object.entries(pkg.dependencies ?? {}).filter(([name])=>
    !Object.hasOwn(pkg.optionalDependencies ?? {},name) &&
    !(Array.isArray(bundled) && bundled.includes(name)))
}

// Keep aliases separate from the actual package names used for registry access.
export function resolveSpec(name,spec) {
  if (typeof spec !== 'string') return null
  if (!spec.startsWith('npm:')) return semver.validRange(spec) ? {target:name,range:spec} : null
  const match=/^npm:((?:@[a-z0-9._-]+\/)?[a-z0-9_-][a-z0-9._-]*)@(.+)$/i.exec(spec)
  if (!match || !match[2].trim() || !semver.validRange(match[2])) return null
  return {target:match[1],range:match[2]}
}

export function check(packages, history=new Map(), at=new Date().toISOString()) {
  const cutoff = Date.parse(at)
  if (!Number.isFinite(cutoff)) throw Error('Invalid cutoff')
  const byName = new Map(packages.map(p=>[p.name,p]))
  if (byName.size !== packages.length) throw Error('Use one version per package in a batch')
  const edges = new Map(packages.map(p=>[p.name,[]]))
  const checks = []
  for (const pkg of packages) for (const [name,spec] of direct(pkg)) {
    const row = {from:pkg.name,name,spec}
    checks.push(row)
    if (typeof spec === 'string' && spec.startsWith('workspace:')) {
      row.status='workspace-leak'
      continue
    }
    const resolved=resolveSpec(name,spec)
    if (!resolved) {
      row.status='unsupported'
      continue
    }
    const {target,range}=resolved
    if (spec.startsWith("npm:")) Object.assign(row,resolved)
    const times = history.get(target)
    const matches = Object.entries(times ?? {}).filter(([v,t])=>
      semver.valid(v) && semver.satisfies(v,range) && Number.isFinite(Date.parse(t)))
      .sort((a,b)=>Date.parse(a[1])-Date.parse(b[1]))
    const first = matches[0]
    if (first) [row.firstVersion,row.firstPublished]=first
    if (first && Date.parse(first[1]) <= cutoff) row.status='available'
    else if (byName.has(target) && semver.satisfies(byName.get(target).version,range)) {
      row.status='batch'
      edges.get(pkg.name).push(target)
    } else if (first) row.status='published-later'
    else if (times && Object.keys(times).some(v=>semver.valid(v))) row.status='no-match'
    else row.status=byName.has(target)?'batch-mismatch':'unchecked'
  }
  const order=[], cycles=[], done=new Set(), stack=[]
  function visit(name) {
    if (done.has(name)) return
    if (stack.includes(name)) {
      cycles.push([...stack.slice(stack.indexOf(name)),name])
      return
    }
    stack.push(name)
    for (const dep of edges.get(name)) visit(dep)
    stack.pop()
    done.add(name)
    order.push(name)
  }
  for (const name of edges.keys()) visit(name)
  const stages=[]
  const levels=new Map()
  if (!cycles.length) for (const name of order) {
    const level=edges.get(name).reduce((max,dep)=>Math.max(max,levels.get(dep)+1),0)
    levels.set(name,level)
    ;(stages[level]??=[]).push(name)
  }
  const notices=[]
  for (const pkg of packages) for (const [name,spec] of Object.entries(pkg.optionalDependencies ?? {})) {
    if (!Object.hasOwn(pkg.dependencies ?? {},name)) continue
    const resolved=resolveSpec(name,spec)
    if (!resolved) continue
    const {target,range}=resolved
    const times=history.get(target)
    if (!times) continue
    const first=Object.entries(times).filter(([v])=>semver.valid(v)&&semver.satisfies(v,range))
      .sort((a,b)=>Date.parse(a[1])-Date.parse(b[1]))[0]
    if (first && Date.parse(first[1])>cutoff)
      notices.push({from:pkg.name,name,spec,status:'optional-later',firstPublished:first[1]})
  }
  const blocked=checks.some(r=>r.status==='workspace-leak')
  const review=cycles.length || checks.some(r=>!['available','batch'].includes(r.status))
  return {status:blocked?'blocked':review?'review':'ready',order:cycles.length?null:order,stages,cycles,checks,notices}
}

export async function lookup(name) {
  if (!/^(?:@[a-z0-9._-]+\/)?[a-z0-9_-][a-z0-9._-]*$/i.test(name)) throw Error('Invalid registry name')
  const response=await fetch('https://registry.npmjs.org/'+name.replaceAll('/','%2f'),
    {redirect:'error',signal:AbortSignal.timeout(45000)})
  if (!response.ok) throw Error(name+' HTTP '+response.status)
  const data=await response.json()
  if (data.name!==name || !data.time) throw Error('Missing history for '+name)
  return Object.fromEntries(Object.keys(data.versions).filter(v=>data.time[v]).map(v=>[v,data.time[v]]))
}
