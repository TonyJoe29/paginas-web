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
    if(js) await p.waitForFunction(()=>window.medida.lcpMs>0,null,{timeout:3000})
    const info=await p.evaluate(()=>({
      ancho:document.documentElement.scrollWidth,...window.medida,
      bytes:performance.getEntries().filter(e=>['navigation','resource'].includes(e.entryType))
        .reduce((n,e)=>n+e.encodedBodySize,0)
    }))
    paginas.push({width,js,ruta:'/',...info})
    console.log(paginas.at(-1))
    assert(info.bytes>0 && info.bytes<=2200000,'Exceso de carga inicial')
    assert(info.ancho<=width,'Desbordamiento horizontal')
    const links=await p.locator('a[href]').evaluateAll(as=>as.map(a=>({
      url:a.href, destino:!a.hash||Boolean(document.getElementById(a.hash.slice(1)))||/^(inicio|catalogo|tienda|perfil|pedidos|pieza-[a-z]+|tenis|sandalias|bolsa|buscar|lista-[a-z]+|par-[0-9]+-[0-2])$/i.test(a.hash.slice(1))
    })))
    for(const {url,destino} of links) {
      if(!url.startsWith(baseURL)) continue
      const target=new URL(url)
      const ok=target.pathname==='/'?destino:(await p.request.get(url,{maxRedirects:0})).ok()
      enlaces.push({width,js,url,ok})
    }
    await p.screenshot({path:dir+'/portada-'+width+'-'+js+'.png'})
    if(js){
      for(let y=0;y<await p.evaluate(()=>document.body.scrollHeight);y+=640){
        await p.evaluate(y=>scrollTo(0,y),y)
        await p.waitForTimeout(90)
        await p.waitForFunction(()=>Array.from(document.querySelectorAll('img[src]')).every(i=>i.complete))
      }
      await p.evaluate(()=>scrollTo(0,0))
      await p.waitForFunction(()=>[...document.querySelectorAll('img[src]')].every(i=>i.complete&&i.naturalWidth>0))
      assert.equal(await p.locator('.ausente').count(),0)
    }
    await p.screenshot({path:dir+'/pagina-'+width+'-'+js+'.png',fullPage:false})
    if(!js) {
      assert(await p.locator('noscript img').isVisible())
      assert(await p.locator('noscript a').count()===3)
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
  await p.locator('.fav').first().hover()
  await p.waitForFunction(()=>window.movimiento.fotogramas>2)
  interacciones.push({prueba:'Movimiento reducido',resultado:await p.evaluate(()=>window.movimiento)})
  guardar('browser',{paginas,enlaces,interacciones})
}finally{await browser.close()}
