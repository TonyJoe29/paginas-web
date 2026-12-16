import {abrir,guardar,browser,baseURL} from './comun.mjs'
import assert from 'node:assert/strict'
const paginas=[],enlaces=[],interacciones=[]
const estadistica=valores=>{
  const v=valores.slice().sort((a,b)=>a-b)
  return {mediana:v[Math.floor(v.length/2)],p75:v[Math.ceil(v.length*.75)-1]}
}
async function medir(page,width,js,cache){
  await page.goto(baseURL)
  await page.evaluate(async()=>{
    await document.fonts.ready
    await document.querySelector('.escena img').decode()
  })
  if(js) await page.waitForFunction(()=>window.medidas.lcpMs>0)
  await page.waitForTimeout(260)
  const m=await page.evaluate(()=>({
    ...window.medidas,ancho:document.body.scrollWidth,
    bytes:[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].reduce((n,e)=>n+e.transferSize,0),
    portadas:performance.getEntriesByType('resource').filter(e=>e.name.includes('/01-patio-')).length,
    fuentes:Array.from(document.fonts).map(f=>f.status)
  }))
  assert(m.ancho<=width,JSON.stringify(m))
  assert.equal(m.portadas,1)
  assert.deepEqual(m.fuentes,['loaded','loaded'])
  assert(m.bytes<=800000,JSON.stringify({width,cache,...m}))
  paginas.push({ruta:'/',width,js,cache,...m})
}
async function vista(page,width,js){
  for(const a of await page.locator('a').all()){
    const destino=await a.getAttribute('href')
    enlaces.push({width,js,destino,ok:destino.startsWith('#')&&await page.locator(destino).count()===1})
  }
  await page.screenshot({path:'pruebas/evidencia/portada-'+width+'.png'})
  for(const id of ['pako','patio','carta','galeria','llegar','inicio']){
    await page.evaluate(id=>document.getElementById(id).scrollIntoView({behavior:'instant'}),id)
    await page.waitForTimeout(100)
  }
  await page.evaluate(async()=>Promise.all(Array.from(document.images,i=>{i.loading='eager';return i.decode()})))
  await page.screenshot({path:'pruebas/evidencia/pako-'+width+(js?'':'-sin-js')+'.png',fullPage:true})
}
try{
  for(const [width,js] of [[320,true],[390,true],[768,true],[1440,true],[390,false]]){
    for(let i=0;i<(js?5:1);i++){
      const page=await abrir(width,js)
      await medir(page,width,js,'fria')
      if(js) await medir(page,width,js,'caliente')
      if(i===0)await vista(page,width,js)
      await page.close()
    }
    console.log(width,js,'ok')
  }
  const page=await abrir(390,true,{reducedMotion:'reduce'})
  await page.goto(baseURL)
  await page.locator('.mandos button').last().click()
  await page.waitForFunction(()=>document.querySelector('#numero').innerText.startsWith('02'))
  await page.click('a[href="#carta"]')
  await page.click('#tab-frios')
  const resultado=await page.evaluate(async()=>{
    const activas=[]
    for(let i=0;i<10;i++){
      await new Promise(requestAnimationFrame)
      for(const a of document.getAnimations())activas.push(a.effect.getTiming().duration)
    }
    return {reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,fotogramas:10,activas}
  })
  interacciones.push({prueba:'Movimiento reducido',resultado})
  const resumen=[]
  for(const width of [320,390,768,1440])for(const cache of ['fria','caliente']){
    const filas=paginas.filter(p=>p.width===width&&p.js&&p.cache===cache)
    resumen.push({width,cache,lcp:estadistica(filas.map(p=>p.lcpMs)),cls:estadistica(filas.map(p=>p.cls)),bytes:estadistica(filas.map(p=>p.bytes))})
  }
  guardar('browser',{paginas,enlaces,interacciones,resumen})
}finally{await browser.close()}
