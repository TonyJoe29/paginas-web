'use strict'
// Cada escritura usa el mismo registro en una transacción exclusiva entre pestañas.
const tienda=(()=>{
 let db
 const nuevo=()=>({stock:Object.fromEntries(Object.values(indice).map(v=>[v.sku,v.unidades])),bolsa:{},pedidos:[],revision:0})
 function abrir(){
  return new Promise((ok,fail)=>{
   const req=indexedDB.open('sw3-prototipo-'+ruta,1)
   req.onupgradeneeded=()=>req.result.createObjectStore('local')
   req.onsuccess=()=>{db=req.result;db.onversionchange=()=>db.close();ok()}
   req.onerror=()=>fail(req.error)
  })
 }
 function total(bolsa){
  return Object.entries(bolsa).reduce((s,[k,n])=>s+indice[k].precio*n,0)
 }
 function operar(fn){
  return new Promise((ok,fail)=>{
   const tx=db.transaction('local',fn?'readwrite':'readonly'),tabla=tx.objectStore('local')
   const req=tabla.get(1)
   let estado,error,pedido
   req.onsuccess=()=>{
    try{
     estado=req.result||nuevo()
     if(fn){pedido=fn(estado);tabla.put(estado,1)}
    }catch(e){error=e;tx.abort()}
   }
   tx.onabort=()=>fail(error||tx.error)
   tx.oncomplete=()=>ok({estado,pedido})
  })
 }
 function cambiar(k,delta){
  return operar(s=>{
   const n=delta==='quitar'?0:(s.bolsa[k]||0)+delta
   if(!indice[k]||!Number.isSafeInteger(n)||n<0||n>s.stock[k])throw Error('Esa cantidad ya no está disponible. Revisa tu bolsa.')
   if(n)s.bolsa[k]=n
   else delete s.bolsa[k]
   s.revision++
  })
 }
 function confirmar(id,revision,importe,metodo){
  return operar(s=>{
   const previo=s.pedidos.find(p=>p.id===id)
   if(previo)return previo
   const entradas=Object.entries(s.bolsa)
   if(!entradas.length||s.revision!==revision||total(s.bolsa)+envio(total(s.bolsa),metodo)!==importe)throw Error('La bolsa cambió. Revisa las cantidades antes de confirmar.')
   for(const [k,n] of entradas){
    if(!indice[k]||!Number.isSafeInteger(n)||n<1||n>s.stock[k])throw Error('Existencias insuficientes. Ajusta la cantidad en la bolsa.')
   }
   const pedido={id,importe,metodo,fecha:Date.now(),lineas:entradas.map(([k,n])=>({k,n,precio:indice[k].precio}))}
   for(const [k,n] of entradas)s.stock[k]-=n
   s.pedidos.unshift(pedido);s.bolsa={};s.revision++
   return pedido
  })
 }
 return {abrir,leer:()=>operar(),total,cambiar,confirmar}
})()
