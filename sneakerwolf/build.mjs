import {cpSync,readFileSync} from 'node:fs'
const html=readFileSync('sitio/index.html','utf8')
if(!html.includes('noindex'))throw Error('Falta la restricción de indexación')
cpSync('sitio','dist',{recursive:true})
