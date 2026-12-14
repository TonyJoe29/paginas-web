import assert from 'node:assert/strict'
import { baseURL, chromium, dir, guardar, ventana, servicios, validarServicio } from './base.mjs'

const paginas = [], enlaces = [], interacciones = []
const browser = await chromium.launch()
try {
  for (const [width, height, js] of [[1440, 960, true], [768, 1024, true],
    [390, 844, true], [320, 700, true], [390, 844, false]]) {
    const page = await ventana(browser, width, height, js)
    if (js) await page.addInitScript(() => {
      window.metricas = { lcpMs: 0, cls: 0 }
      new PerformanceObserver(list => {
        window.metricas.lcpMs = list.getEntries().at(-1).startTime
      }).observe({ type: 'largest-contentful-paint', buffered: true })
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.metricas.cls += entry.value
        }
      }).observe({ type: 'layout-shift', buffered: true })
    })
    await page.goto(baseURL)
    await page.evaluate(() => document.fonts.ready.then(() => true))
    if (js) await page.waitForFunction(() => window.metricas.lcpMs > 0)
    await page.screenshot({ path: dir + '/' + width + (js ? '' : '-sin-js') + '.png', fullPage: true })
    const datos = await page.evaluate(() => ({
      ancho: document.documentElement.scrollWidth, ...window.metricas
    }))
    assert(datos.ancho <= width, 'Desborde en ' + width)
    paginas.push({ ruta: '/', width, height, js, ...datos })
    const links = await page.locator('a[href]').evaluateAll(nodes => nodes.map(a => ({
      href: a.getAttribute('href'), ok: a.href.startsWith(location.href + '#') &&
        !!document.getElementById(a.hash.slice(1))
    })))
    assert(links.some(a => a.href === '#visita'))
    enlaces.push(...links.map(a => ({ width, js, ...a })))
    const visita = await page.locator('#visita').innerText()
    assert.match(visita, /Bernardo\s+Vázquez\s+317/i)
    assert(visita.replace(/\D/g, '').includes('6691483164'))
    for (const dato of ['10:00', '19:00', '16:00', 'cerrado']) assert(visita.toLowerCase().includes(dato), visita)
    const carta = await page.locator('body').innerText()
    for (const opcion of servicios) validarServicio(carta, opcion)
    if (!js) assert(!await page.locator('#simular').isVisible())

    if (width === 390 && js) {
      await page.locator('input[name=servicio]').last().check()
      await page.locator('.escala i').evaluate(async el => {
        await Promise.all(el.getAnimations().map(a => a.finished))
      })
      await page.screenshot({ path: dir + '/completo.png', fullPage: true })
      await page.locator('input[name=servicio]').first().check()
      for (const reduce of [false, true]) {
        await page.emulateMedia({ reducedMotion: reduce ? 'reduce' : 'no-preference' })
        const resultado = await page.evaluate(async () => {
          const radios = document.querySelectorAll('input[name=servicio]')
          const activas = new Set()
          let fotogramas = 0
          for (const index of [2, 0, 2]) {
            radios[index].click()
            for (let i = 0; i < 5; i++) {
              await new Promise(requestAnimationFrame)
              fotogramas++
              for (const a of document.getAnimations()) activas.add(a.effect.getComputedTiming().duration)
            }
          }
          return { reduce: matchMedia('(prefers-reduced-motion: reduce)').matches,
            fotogramas, activas: [...activas] }
        })
        validarServicio(await page.locator('#resumen').innerText(), servicios[2])
        const fracciones = await page.evaluate(async () => {
          const barra = document.querySelector('.escala i')
          const valores = []
          for (const opcion of document.querySelectorAll('input[name=servicio]')) {
            opcion.click()
            await new Promise(requestAnimationFrame)
            await Promise.all(barra.getAnimations().map(a => a.finished))
            valores.push(barra.getBoundingClientRect().width / barra.parentElement.getBoundingClientRect().width)
          }
          return valores
        })
        assert.deepEqual(fracciones, [0.5, 0.5, 1])
        resultado.fracciones = fracciones
        interacciones.push({ prueba: reduce ? 'Movimiento reducido' : 'Interrupción', resultado })
      }
    }
    await page.context().close()
  }
  guardar('browser', { paginas, enlaces, interacciones, navegador: 'Chromium ' + browser.version() })
} finally {
  await browser.close()
}
