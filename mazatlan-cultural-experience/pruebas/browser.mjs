import {chromium,vista,rutas,guardar,dir,presupuesto,baseURL} from './comun.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const fuentes=Object.values(JSON.parse(readFileSync('fuentes.json'))).map(x=>x[2])
for(const f of JSON.parse(readFileSync("docs/creative/v2/inventario.json")))fuentes.push(new URL(f.ficha).href,new URL(f.urlLicencia).href)
const browser=await chromium.launch()
const report={paginas:[],enlaces:[],interacciones:[],errores:[],navegador:browser.version()}
try{
 for(const [width,js] of [[1440,true],[768,true],[390,true],[320,true],[390,false]]){
  const p=await vista(browser,width,js,report.errores)
  const ids=new Map()
  if(js)await p.addInitScript(()=>{
    window.medicion={cls:0,lcpMs:0}
    for(const type of ['largest-contentful-paint','layout-shift']){
      new PerformanceObserver(list=>{
        for(const e of list.getEntries()){
          if(e.entryType==='largest-contentful-paint')window.medicion.lcpMs=e.startTime
          else if(!e.hadRecentInput)window.medicion.cls+=e.value
        }
      }).observe({type,buffered:true})
    }
  })
  for(const ruta of rutas){
    await p.goto(ruta)
    if(js){
      await p.evaluate(async()=>{
        await document.fonts.ready
        await Promise.all([...document.querySelectorAll('figure img:not([loading])')].map(el=>el.decode()))
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
      })
      await p.waitForFunction(()=>window.medicion.lcpMs>0)
    }
    await p.waitForTimeout(180)
    const data=await p.evaluate(()=>({
      ancho:document.documentElement.scrollWidth,
      inicial:performance.getEntriesByType('resource').filter(x=>x.name.endsWith('.webp')).map(x=>x.name),
      ids:[...document.querySelectorAll('[id]')].map(el=>el.id),
      enlaces:[...document.links].map(el=>el.href),
      ...window.medicion
    }))
    data.inicial=data.inicial.reduce((sum,u)=>sum+readFileSync('dist'+new URL(u).pathname).length,0)
    assert(data.inicial<=presupuesto.inicial,'Carga inicial '+ruta+' '+width+' '+data.inicial)
    assert.equal(await p.locator('h1').count(),1)
    assert.equal(new Set(data.ids).size,data.ids.length)
    ids.set(new URL(ruta,baseURL).pathname,data.ids)
    const {enlaces,ids:_,...metricas}=data
    report.paginas.push({ruta,width,js,...metricas})
    for(const href of enlaces) report.enlaces.push({ruta,width,js,href})
    if(js&&([390,1440].includes(width)||ruta==='/'))await p.screenshot({path:dir+'/'+width+'-'+(ruta.slice(1)||'index').split('.')[0]+'.png',fullPage:true})
    for(const img of await p.locator('img').all()){
      await img.scrollIntoViewIfNeeded()
      await img.evaluate(el=>el.decode())
      const path=new URL(await img.evaluate(x=>x.currentSrc)).pathname
      const budget=await img.getAttribute('loading')==='lazy'?presupuesto.secundaria:width<=700?presupuesto.movil:presupuesto.imagen
      assert(readFileSync('dist'+path).length<=budget,path+' fuera de presupuesto')
    }
    if(js&&width===320){
      await p.evaluate(()=>{document.documentElement.style.fontSize='200%'})
      const ancho=await p.evaluate(()=>document.documentElement.scrollWidth)
      assert(ancho<=width,'Texto ampliado '+ruta)
      report.interacciones.push({prueba:'Texto al 200%',ruta,width,ancho})
      await p.evaluate(()=>document.documentElement.style.removeProperty('font-size'))
    }
    if(js&&width===320&&ruta==='/'){
      const resultado=await p.evaluate(async()=>{
        const activas=[], reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
        let fotogramas=0
        for(let i=0;i<8;i++){
          await new Promise(requestAnimationFrame)
          fotogramas++
          for(const a of document.getAnimations())activas.push(a.effect.getTiming().duration)
        }
        return {reduce,fotogramas,activas}
      })
      report.interacciones.push({prueba:'Movimiento reducido',resultado})
    }
  }
  for(const e of report.enlaces.filter(e=>e.width===width&&e.js===js)){
    const u=new URL(e.href)
    const dest=ids.get(u.pathname==='/index.html'?'/':u.pathname)
    e.ok=e.href.startsWith(baseURL)?Boolean(dest&&(!u.hash||dest.includes(u.hash.slice(1)))):fuentes.includes(e.href)
    if(!e.ok)console.log('Enlace sin destino',e.href)
  }
  await p.context().close()
 }
 console.log('Errores',report.errores)
 guardar('browser',report)
}finally{await browser.close()}
