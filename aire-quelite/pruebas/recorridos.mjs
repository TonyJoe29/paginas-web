import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const dir='pruebas/evidencia/'
const {runId,baseURL,interacciones}=JSON.parse(readFileSync(dir+'browser.json'))
assert.equal(runId,process.env.WEB_RUN_ID)
const checks=[]
for(const sitio of ['sal','lima']){
  const casos=['goteo','instalar','mantener','frio']
  if(sitio==='sal')casos.push('otro')
  for(const caso of casos){
    const rows=interacciones.filter(i=>i.sitio===sitio&&i.caso===caso)
    assert.deepEqual(rows.map(i=>i.width).sort((a,b)=>a-b),[320,390,768,1440])
    checks.push(sitio+'-'+caso)
  }
}
writeFileSync(dir+'recorridos.json',JSON.stringify({runId,baseURL,checks},null,2))
