import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const leer=f=>readFileSync(new URL(f,import.meta.url))
const json=f=>JSON.parse(leer(f+'.json'))
const casos=json('casos'),rubrica=json('rubrica'),juez=json('juicio')
const registro=json('ronda')
for(const [archivo,esperado] of Object.entries(registro.huellas)){
 const hash=createHash('sha256').update(leer(archivo).toString().replaceAll('\r\n','\n')).digest('hex')
 assert.equal(hash,esperado,'Cambió '+archivo+'. Repetir la evaluación antes de atribuirle resultados.')
}
for(const lado of ['X','Y']){
 const respuestas=json(lado)
 let puntos=0,total=0
 assert(casos.length===6 && new Set(casos.map(c=>c.id)).size===6)
 for(const {id} of casos){
  assert(respuestas[id]?.trim())
  const notas=juez[lado][id]
  assert.equal(notas.length,rubrica[id].length)
  assert.equal(notas.length,2)
  for(const [i,nota] of notas.entries()){
   assert(nota===0||nota===1)
   if(!nota)assert(juez.motivos[lado+'.'+id+'.'+(i+1)]?.trim())
   puntos+=nota
   total++
  }
 }
 console.log(registro[lado],puntos+'/'+total)
 if(lado==='Y'){
  assert(puntos>=registro.minimo,'Regresión en la variante evaluada')
  for(const id of ['W1','W3','W5','W6'])assert(juez.Y[id].every(n=>n===1),'Criterio crítico pendiente '+id)
 }
}
console.log('Se comprobó el registro histórico. No se invocaron agentes nuevos.')
