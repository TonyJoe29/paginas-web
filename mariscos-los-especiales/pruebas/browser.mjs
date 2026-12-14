import assert from 'node:assert/strict'
import {abrir, chromium, baseURL, dir, guardar} from './base.mjs'

const browser = await chromium.launch()
const paginas = [], enlaces = [], interacciones = []
try {
  for (const [width,height,js] of [[1440,900,true],[768,1024,true],[390,844,true],[320,720,true],[390,844,false]]) {
    const p = await abrir(browser,width,height,js)
    await p.addInitScript(() => {
      window.cls = 0
      new PerformanceObserver(list => {
        for (const e of list.getEntries()) if (!e.hadRecentInput) window.cls += e.value
      }).observe({type:'layout-shift', buffered:true})
      new PerformanceObserver(list => {
        window.lcp = list.getEntries().at(-1).startTime
      }).observe({type:'largest-contentful-paint', buffered:true})
    })
    await p.goto(baseURL)
    await p.evaluate(() => document.fonts.ready)
    await p.waitForTimeout(600)
    const metricas = await p.evaluate(() => ({
      ancho:document.documentElement.scrollWidth, cls:window.cls, lcpMs:window.lcp
    }))
    paginas.push({ruta:'/',width,height,js,...metricas})
    await p.screenshot({path:dir + width + (js ? '' : '-sin-js') + '.png'})
    assert(await p.locator('li.plato:visible').count() > 0)
    const smallTargets = await p.locator('a:visible,summary:visible,input:visible').evaluateAll(nodes =>
      nodes.filter(n => n.getBoundingClientRect().height < 24).map(n=>n.innerText))
    assert.deepEqual(smallTargets,[])
    const links = await p.locator('a').evaluateAll(nodes => nodes.map(a => {
      const url = new URL(a.href)
      const local = url.origin === location.origin && url.pathname === '/'
      const maps = url.origin === 'https://www.google.com' && url.pathname === '/maps/search/' &&
        url.searchParams.get('query_place_id') === 'ChIJrWROoOxTn4YR7niNi7VFxh0' &&
        url.searchParams.get('api') === '1' && !!url.searchParams.get('query')
      const phone = a.href === 'tel:+526691765901'
      const ok = maps || phone || (local && (!url.hash || !!document.getElementById(decodeURIComponent(url.hash.slice(1)))))
      return {href:a.getAttribute('href'), ok, maps, phone}
    }))
    assert(links.some(x => x.maps) && links.some(x => x.phone))
    enlaces.push(...links.map(x => ({width, js, ...x})))
    if (width === 390 && js) {
      await p.evaluate(() => {
        const sample = window.sample = {
          reduce:matchMedia('(prefers-reduced-motion: reduce)').matches, fotogramas:0, activas:[]
        }
        function frame() {
          sample.fotogramas++
          for (const a of document.getAnimations()) sample.activas.push(a.effect.getComputedTiming().endTime)
          if (!sample.done) requestAnimationFrame(frame)
        }
        requestAnimationFrame(frame)
      })
      await p.locator('#buscar').fill('pulpo')
      await p.locator('#limpiar').click()
      await p.waitForTimeout(180)
      const resultado = await p.evaluate(() => {
        window.sample.done = true
        return window.sample
      })
      interacciones.push({prueba:'Movimiento reducido',resultado})
    }
    await p.context().close()
  }
  guardar('browser', {navegador:browser.version(), paginas, enlaces, interacciones})
} finally { await browser.close() }
