'use strict'
// Cada escritura usa el mismo registro en una transacción exclusiva entre pestañas.
const tienda=(()=>{
 let db
 const nuevo=()=>({stock:Object.fromEntries(Object.values(indice).map(v=>[v.sku,v.unidades])),bolsa:{},pedidos:[],revision:0})
 function abrir(){
  return new Promise((ok,fail)=>{
   const req=indexedDB.open('sneakerwolf-v4',1)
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
     for(const v of Object.values(indice))estado.stock[v.sku]??=v.unidades; for(const k in estado.bolsa)if(!indice[k])delete estado.bolsa[k]; if(fn){pedido=fn(estado);tabla.put(estado,1)}
    }catch(e){error=e;tx.abort()}
   }
   tx.onabort=()=>fail(error||tx.error)
   tx.oncomplete=()=>ok({estado,pedido})
  })
 }
 function cambiar(k,delta,revision){
  return operar(s=>{
   if(revision!==s.revision)throw Error('La bolsa cambió en otra pestaña. Revisa las cantidades.')
   const n=delta==='quitar'?0:(s.bolsa[k]||0)+delta
   if(!indice[k]||!Number.isSafeInteger(n)||n<0||n>s.stock[k])throw Error('Esa cantidad ya no está disponible. Revisa tu bolsa.')
   if(n)s.bolsa[k]=n
   else delete s.bolsa[k]
   s.revision++
  })
 }
 function confirmar(id,revision,importe,metodo,pago){
  return operar(s=>{
   const previo=s.pedidos.find(p=>p.id===id)
   if(previo)return previo
   const entradas=Object.entries(s.bolsa)
   if(!entradas.length||s.revision!==revision||total(s.bolsa)+envio(total(s.bolsa),metodo)!==importe)throw Error('La bolsa cambió. Revisa las cantidades antes de confirmar.')
   for(const [k,n] of entradas){
    if(!indice[k]||!Number.isSafeInteger(n)||n<1||n>s.stock[k])throw Error('Existencias insuficientes. Ajusta la cantidad en la bolsa.')
   }
   if(!['Tarjeta','Transferencia'].includes(pago))throw Error('Elige un método de pago')
   const pedido={id,importe,metodo,pago,paso:0,porte:envio(total(s.bolsa),metodo),fecha:Date.now(),lineas:entradas.map(([k,n])=>({k,n,t:indice[k].t,modelo:nombre(indice[k].p),precio:indice[k].precio}))}
   for(const [k,n] of entradas)s.stock[k]-=n
   s.pedidos.unshift(pedido);s.bolsa={};s.revision++
   return pedido
  })
 }
 function avanzar(id){return operar(s=>{const p=s.pedidos.find(x=>x.id===id);if(p)p.paso=Math.min(3,p.paso+1)})}
 return {reiniciar:()=>operar(s=>Object.assign(s,nuevo(),{revision:s.revision+1})),avanzar,abrir,leer:()=>operar(),total,cambiar,confirmar}
})()
