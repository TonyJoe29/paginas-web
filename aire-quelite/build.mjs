import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'

mkdirSync('dist',{recursive:true})
for(const sitio of ['lima','sal']){
  let bytes=0
  for(const ext of ['html','css','js']){
    const nombre=sitio+'.'+ext
    const data=readFileSync(sitio+'/'+(ext==='html'?'index.html':nombre))
    bytes+=data.length
    writeFileSync('dist/'+nombre,data)
  }
  assert(bytes<=60*1024)
  console.log(sitio,bytes,'bytes')
}
