import assert from 'node:assert/strict'
import {captura, ejecutar} from './entorno.mjs'

async function comprobarReduccion(page) {
  await page.locator('#next').click()
  await page.locator('#prev').click()
  await page.locator('#ver').click()
  await page.locator('#panel .add').click()
  await page.locator('#panel .close').click()
}

function observar() {
  const datos = window.medidas = {lcpMs: null, cls: 0}
  new PerformanceObserver(lista => {
    for (const entrada of lista.getEntries()) {
      datos.lcpMs = entrada.startTime
      datos.elemento = entrada.element?.localName
    }
  }).observe({type: 'largest-contentful-paint', buffered: true})
  let inicio, ultimo, suma = 0
  new PerformanceObserver(lista => {
    for (const evento of lista.getEntries()) {
      if (evento.hadRecentInput) continue
      const t = evento.startTime
      if (!suma || t - inicio >= 5000 || t - ultimo >= 1000) {
        suma = 0
        inicio = t
      }
      suma += evento.value
      ultimo = t
      datos.cls = Math.max(datos.cls, suma)
    }
  }).observe({type: 'layout-shift', buffered: true})
}

await ejecutar('browser', async (report, abrir) => {
  report.paginas = []
  report.enlaces = []
  report.interacciones = []
  for (const [width, js] of [[1440,true], [768,true], [390,true], [320,true], [390,false]]) {
    const page = await abrir(width, js)
    if (js) await page.addInitScript(observar)
    await page.goto(report.baseURL)
    await page.evaluate(() => document.fonts.ready.then(() => true))
    if (js) {
      // Mantener abierta la ventana inicial de observación tras la carga de fuentes.
      const fin = await page.evaluate(() => performance.now() + 350)
      await page.waitForFunction(t => performance.now() >= t && window.medidas.lcpMs > 0, fin)
    }
    const nombre = String(width) + (js ? '' : '-sin-js')
    if(js) await captura(page, nombre)
    else await page.screenshot({path:'pruebas/evidencia/'+nombre+'.jpg'})
    const datos = await page.evaluate(() => ({
      ...window.medidas,
      ancho: document.documentElement.scrollWidth,
      alto: innerHeight,
      bytesTransferidos: ['navigation', 'resource'].flatMap(tipo => performance.getEntriesByType(tipo))
        .reduce((suma, r) => suma + r.transferSize, 0)
    }))
    report.paginas.push({ruta: '/', width, js, ...datos})
    assert.ok(datos.ancho <= width, 'Desborde en ' + nombre)
    assert.match(await page.locator('main').innerText(), /chocolate|cacao/i)
    assert.equal(await page.locator('#tabletas article details').count(), 3)
    const enlaces = await page.locator('a[href]').evaluateAll(nodos => nodos.map(a => {
      const url = new URL(a.href)
      const ok = url.origin === location.origin && url.pathname === '/' &&
        (!url.hash || !!document.getElementById(decodeURIComponent(url.hash.slice(1))))
      return {href: a.getAttribute('href'), ok}
    }))
    report.enlaces.push(...enlaces.map(e => ({width, js, ...e})))
    // Activar carga diferida únicamente tras medir la entrada.
    if(js) await page.evaluate(async () => {
      const mover = top => window.scrollTo({top, behavior: 'instant'})
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .8) {
        mover(y)
        await new Promise(requestAnimationFrame)
      }
      const visibles = Array.from(document.images).filter(img => img.getClientRects().length)
      await Promise.all(visibles.map(img => img.decode()))
      mover(0)
    })
    if(js) await captura(page, nombre + '-completa', true)
    else await page.screenshot({path:'pruebas/evidencia/'+nombre+'-completa.jpg',fullPage:true})
    if (!js) {
      for (const selector of ['#tabletas article details', '#proceso details']) {
        const detalle = page.locator(selector).first()
        if (!await detalle.evaluate(d => d.open)) await detalle.locator('summary').click()
        assert.ok(await detalle.evaluate(d => d.open && d.innerText.trim().length > d.querySelector('summary').innerText.trim().length))
      }
    }
    await page.context().close()
  }
  const page = await abrir(390, true, true)
  await page.goto(report.baseURL)
  await page.evaluate(() => {
    const datos = window.movimiento = {
      reduce: matchMedia('(prefers-reduced-motion: reduce)').matches,
      fotogramas: 0, activas: []
    }
    function medir() {
      datos.fotogramas++
      for (const a of document.getAnimations()) {
        const ms = a.effect.getComputedTiming().endTime
        if (!datos.activas.includes(ms)) datos.activas.push(ms)
      }
      requestAnimationFrame(medir)
    }
    medir()
  })
  await comprobarReduccion(page)
  await page.waitForFunction(() => window.movimiento.fotogramas > 2)
  report.interacciones.push({
    prueba: 'Movimiento reducido',
    resultado: await page.evaluate(() => window.movimiento)
  })
})
