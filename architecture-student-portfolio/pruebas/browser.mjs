import {launch,cfg,save,context,dir} from './local.mjs'
import assert from 'node:assert/strict'
const b=await launch()
const report={navegador:b.version(),enlaces:[],errores:[],paginas:[],interacciones:[]}
try{
 for(const [width,js] of [[1440,true],[768,true],[390,true],[390,false],[320,true]]){
 const c=await context(b,{javaScriptEnabled:js,reducedMotion:'reduce',viewport:{width,height:width===1440?900:844}})
 const p=await c.newPage()
 p.on('pageerror',e=>report.errores.push(String(e)))
 p.on('response',r=>{if(!r.ok())report.errores.push([r.status(),r.url()])})
 await p.addInitScript(()=>{
  window.metrics={cls:0,lcpMs:0}
  new PerformanceObserver(list=>{for(const e of list.getEntries())window.metrics.lcpMs=Math.round(e.startTime)}).observe({type:'largest-contentful-paint',buffered:true})
  new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.metrics.cls+=e.value}).observe({type:'layout-shift',buffered:true})
 })
 for(const [i,ruta] of cfg.rutas.entries()){
  await p.goto(ruta)
  if(js&&i!==4)await p.waitForSelector('.ready canvas',{timeout:12000})
  if(js)await p.waitForFunction(()=>window.metrics.lcpMs>0,null,{timeout:4500})
  await p.waitForTimeout(210)
  const data=await p.evaluate(()=>({
   ...window.metrics,ancho:document.documentElement.scrollWidth,triangulos:document.querySelector('canvas')?.dataset.triangulos,
   links:Array.from(document.links,a=>[a.href, !a.hash||!!document.getElementById(a.hash.slice(1))])
  }))
  const {links,...metrics}=data
  report.paginas.push({ruta,width,js,...metrics})
  for(const [href,hash] of links){
   const u=new URL(href)
   let ok=u.origin===new URL(p.url()).origin
   if(ok&&u.pathname===new URL(p.url()).pathname)ok=hash
   else if(ok){
    const result=await c.request.get(u.origin+u.pathname)
    ok=result.ok()&&(!u.hash||(await result.text()).includes('id="'+u.hash.slice(1)+'"'))
   }
   report.enlaces.push({width,js,ruta,href:u.pathname+u.hash,ok})
  }
  if(js&&i===0&&width===1440){
   const resultado=await p.evaluate(async()=>{
    let activas=[],fotogramas=0
    document.querySelector('button[data-mode=whole]').click()
    for(let i=0;i<6;i++){
     await new Promise(requestAnimationFrame)
     fotogramas++
     activas.push(...document.getAnimations().map(a=>a.effect.getTiming().duration))
    }
    return {reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,activas,fotogramas}
   })
   report.interacciones.push({prueba:'Movimiento reducido',resultado})
   await p.locator('button[data-mode=split]').click()
  }
  if(!js&&i!==4){
   assert(await p.locator('.poster').isVisible())
   assert(!await p.locator('#ampliar').isVisible())
   assert((await p.locator('.note').textContent()).includes('Consulta las láminas'))
  }
  await p.screenshot({path:dir+i+'-'+width+(js?'':'-estatico')+'.jpg',quality:90})
  if(js&&(width===390||width===1440)&&i!==4){
   await p.locator('.views img').first().scrollIntoViewIfNeeded()
   await p.evaluate(()=>Promise.all([...document.querySelectorAll('.views img')].map(i=>i.decode())))
   if(width===1440)await p.locator('.detail,.material').screenshot({path:dir+i+'-detalle.jpg'})
   await p.locator('.views').screenshot({path:dir+i+'-vistas-'+width+'.jpg'})
  }
  await p.evaluate(()=>document.documentElement.style.fontSize='200%')
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Texto al 200% '+width+ruta)
  console.log(width,js,ruta,metrics)
 }
 await c.close()
 }
}finally{save('browser',report);await b.close()}
