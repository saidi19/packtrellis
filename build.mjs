import {build} from 'esbuild'
import fs from 'node:fs'
await build({entryPoints:['action.mjs'],platform:'node',format:'cjs',target:'node24',bundle:true,outfile:'dist/action.cjs'})
fs.writeFileSync('dist/NOTICE.txt',['semver/LICENSE','tar/LICENSE.md'].map(file=>file+'\n'+fs.readFileSync('node_modules/'+file,'utf8').replaceAll('\r\n','\n')).join('\n'))
await build({
  entryPoints:['cli.mjs'],platform:'node',format:'esm',target:'node22',bundle:true,
  banner:{js:"#!/usr/bin/env node\nimport {createRequire} from 'node:module'\nconst require=createRequire(import.meta.url)"},
  outfile:'dist/cli.mjs'
})
