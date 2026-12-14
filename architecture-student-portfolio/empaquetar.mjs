import fs from 'node:fs'
import {createRequire} from 'node:module'
import {resolve} from 'node:path'
const req=createRequire(import.meta.url)
const es=req(process.env.ESBUILD_PATH||'esbuild')
const license=fs.readFileSync('estudio/node_modules/three/LICENSE','utf8')
es.buildSync({entryPoints:['fuente/app.js'],bundle:true,minify:true,format:'iife',target:'es2022',nodePaths:[resolve('estudio/node_modules')],outfile:'publico/app.js',banner:{js:'/*! Three.js\n'+license+'*/'}})
