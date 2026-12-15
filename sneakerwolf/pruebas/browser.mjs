import assert from 'node:assert/strict'
import {baseURL,browser,dir,guardar,pagina} from './comun.mjs'

const paginas=[], enlaces=[], interacciones=[]
try {
  for(const [width,js] of [[1440,true],[768,true],[390,true],[320,true],[390,false]]) {
    const p = await pagina(width,js)
    if(js) await p.addInitScript(()=>{
      window.medida={lcpMs:0,cls:0}
      new PerformanceObserver(list=>{
        for(const e of list.getEntries()) window.medida.lcpMs=e.startTime
      }).observe({type:'largest-contentful-paint',buffered:true})
      new PerformanceObserver(list=>{
        for(const e of list.getEntries()) if(!e.hadRecentInput) window.medida.cls+=e.value
      }).observe({type:'layout-shift',buffered:true})
    })
    await p.goto(baseURL,{waitUntil:'networkidle'})
    const info=await p.evaluate(()=>({
      ancho:document.documentElement.scrollWidth,...window.medida,
      bytes:performance.getEntries().filter(e=>['navigation','resource'].includes(e.entryType))
        .reduce((n,e)=>n+e.encodedBodySize,0)
    }))
    paginas.push({width,js,ruta:'/',...info})
    console.log(paginas.at(-1))
    assert(info.bytes>0 && info.bytes<=750000,'Exceso de carga inicial')
    assert(info.ancho<=width,'Desbordamiento horizontal')
    const links=await p.locator('a[href]').evaluateAll(as=>as.map(a=>({
      url:a.href, destino:!a.hash||Boolean(document.getElementById(decodeURIComponent(a.hash.slice(1))))
    })))
    for(const {url,destino} of links) {
      if(!url.startsWith(baseURL)) continue
      const target=new URL(url)
      const ok=target.pathname==='/'?destino:(await p.request.get(url,{maxRedirects:0})).ok()
      enlaces.push({width,js,url,ok})
    }
    await p.screenshot({path:dir+'/portada-'+width+'-'+js+'.png'})
    await p.screenshot({path:dir+'/pagina-'+width+'-'+js+'.png',fullPage:true})
    if(!js) {
      assert(await p.locator('.still').isVisible())
      assert(await p.locator('noscript a').count()>=6)
    }else{
      await p.evaluate(()=>document.documentElement.style.fontSize='200%')
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Desborde al 200 % en '+width)
    }
    await p.context().close()
  }
  const p=await pagina(390,true,'reduce')
  await p.goto(baseURL,{waitUntil:'networkidle'})
  await p.evaluate(()=>{
    const data=window.movimiento={reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,fotogramas:0,activas:[]}
    function sample(){
      data.fotogramas++
      for(const a of document.getAnimations())data.activas.push(a.effect.getComputedTiming().duration)
      requestAnimationFrame(sample)
    }
    sample()
  })
  for(const id of ['suela','frente','perfil'])await p.locator('[data-id="'+id+'"]').click()
  await p.waitForFunction(()=>window.movimiento.fotogramas>2)
  interacciones.push({prueba:'Movimiento reducido',resultado:await p.evaluate(()=>window.movimiento)})
  guardar('browser',{paginas,enlaces,interacciones})
}finally{await browser.close()}
