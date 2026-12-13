// Ejecución local. PLAYWRIGHT_PATH admite una instalación externa existente.
import { chromium } from './motor.mjs'
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { strict as assert } from 'node:assert'

const baseURL = process.env.WEB_TEST_URL || 'http://127.0.0.1:4173/'
assert.match(baseURL,/^http:\/\/127\.0\.0\.1:\d+\/$/)
const folder = fileURLToPath(new URL('./evidencia/', import.meta.url))
await mkdir(folder, { recursive: true })
const browser = await chromium.launch()
const report = {
  runId: process.env.WEB_RUN_ID,
  fecha: new Date().toISOString(), navegador: browser.version(), baseURL,
  condiciones: 'Chromium sin interfaz, servidor local, sin limitación de CPU o red, DPR 1. Tamaños emulados. LCP y CLS de carga. Eventos de laboratorio, sin INP de campo.',
  paginas: [], interacciones: [], errores: [], enlaces: [], capturas: []
}
const routes = ['/', ...['proyectos', 'estudio', 'contacto', 'horizonte', 'loma',
  'bruma', 'distrito', 'origen', 'marea'].map(name => '/' + name + '.html')]
const links = new Set()
const anchors = new Map()
const pause = ms => new Promise(done => setTimeout(done, ms))
function issue(label, error) {
  const detail = label + ' — ' + (error.message || error)
  report.errores.push(detail)
  console.error(detail)
}
async function check(label, fn) {
  try {
    const result = await fn()
    report.interacciones.push({ prueba: label, resultado: result ?? 'correcto' })
  } catch (error) { issue(label, error) }
}
async function capture(page, name, fullPage = false) {
  await page.screenshot({ path: join(folder, name + '.jpg'), quality: 85, fullPage })
  report.capturas.push(name + '.jpg')
}
function observe() {
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
    const registro=window.__movimiento={fotogramas:0,duraciones:new Set()}
    const medir=()=>{
      registro.fotogramas++
      for(const a of document.getAnimations())registro.duraciones.add(a.effect.getComputedTiming().activeDuration)
      requestAnimationFrame(medir)
    }
    requestAnimationFrame(medir)
  }
  const data = window.__mediciones = { lcpMs: null, cls: 0, eventos: [] }
  let start = -Infinity, last = -Infinity, score = 0
  for (const type of ['largest-contentful-paint', 'layout-shift', 'event']) {
    if (!PerformanceObserver.supportedEntryTypes.includes(type)) continue
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) {
        if (type === 'largest-contentful-paint') data.lcpMs = Math.round(entry.startTime)
        if (type === 'layout-shift' && !entry.hadRecentInput) {
          if (entry.startTime - last >= 1000 || entry.startTime - start >= 5000) {
            start = entry.startTime
            score = 0
          }
          score += entry.value
          last = entry.startTime
          data.cls = Math.max(data.cls, score)
        }
        if (type === 'event' && entry.interactionId) {
          data.eventos.push({ nombre: entry.name, ms: entry.duration, id: entry.interactionId })
        }
      }
    }).observe({ type, buffered: true, durationThreshold: 16 })
  }
}
async function audit(page, route, width, js) {
  const response = await page.goto(route)
  assert.equal(response.status(), 200)
  await page.evaluate(() => document.fonts.ready)
  await pause(route === '/' ? 1300 : 350)
  if (js) await page.waitForFunction(()=>window.__mediciones.lcpMs!==null,null,{timeout:3000}).catch(()=>{})
  const info = await page.evaluate(() => ({
    titulo: document.title, idioma: document.documentElement.lang,
    descripcion: document.querySelector('meta[name="description"]')?.content,
    h1: [...document.querySelectorAll('h1')].filter(el => el.offsetWidth).map(el => el.textContent),
    ancho: document.documentElement.scrollWidth,
    altAusente: document.querySelectorAll('img:not([alt])').length,
    camposSinEtiqueta: [...document.querySelectorAll('select,input:not([type=hidden]),textarea')]
      .filter(el => !el.labels.length && !el.hasAttribute('aria-label') && !el.hasAttribute('aria-labelledby')).length,
    ids: [...document.querySelectorAll('[id]')].map(el => el.id),
    enlaces: [...document.links].map(el => el.href),
    ...window.__mediciones,
    bytesCarga: [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')]
      .reduce((sum, res) => sum + res.transferSize, 0)
  }))
  const { ids, enlaces, ...entry } = info
  anchors.set(new URL(route, baseURL).pathname, new Set(ids))
  for (const href of enlaces) links.add(href)
  report.paginas.push({ ruta: route, width, js, ...entry })
  if (js && (!entry.lcpMs || entry.lcpMs > 2500 || entry.cls > .1)) {
    issue(route + ' ' + width, 'Presupuesto de carga ' + JSON.stringify([entry.lcpMs, entry.cls]))
  }
  if (info.ancho > width || !info.titulo || !info.descripcion || !info.idioma.startsWith('es') ||
    info.altAusente || info.camposSinEtiqueta || !info.h1.length || new Set(ids).size !== ids.length) {
    issue(route + ' ' + width, 'Comprobar semántica o desbordamiento ' + JSON.stringify(entry))
  }
  const name = (route === '/' ? 'inicio' : route.slice(1,-5)) + '-' + width + (js ? '' : '-sin-js')
  if (route === '/') await capture(page, name)
  const broken = await page.evaluate(async () => {
    const images = Array.from(document.images)
    images.forEach(img => { img.loading = 'eager' })
    await Promise.allSettled(images.map(img => img.decode()))
    return images.filter(img => !img.naturalWidth).map(img => img.src)
  })
  if (broken.length) issue(name, 'Imágenes sin cargar ' + broken.join(', '))
  if (js && (width === 1440 || routes.slice(0,5).includes(route))) {
    if (route === '/' || route === '/estudio.html' || route === '/horizonte.html') {
      await page.evaluate(() => window.scrollTo({ top: innerHeight * .8, behavior: 'instant' }))
      await pause(800)
      await capture(page, name + '-scroll')
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    }
    await capture(page, name + '-completa', true)
  }
}
async function exercise(page, route, width) {
  if (route === '/') {
    await check('Teclado y carrusel ' + width, async () => {
      await page.keyboard.press('Tab')
      const foco = await page.evaluate(() => document.activeElement.outerHTML.slice(0,150))
      assert(!foco.startsWith('<body'))
      const title = page.locator('.hero h1:visible').first()
      const initial = await title.innerText()
      await page.locator('#siguiente').focus()
      await page.keyboard.press('Enter')
      await pause(180)
      await capture(page, 'transicion-' + width)
      await pause(850)
      const next = await title.innerText()
      assert.notEqual(initial, next)
      await page.locator('#anterior').press('Space')
      await pause(950)
      assert.equal(await title.innerText(), initial)
      return { foco, initial, next, eventos: await page.evaluate(() => window.__mediciones.eventos) }
    })
  }
  if (route === '/proyectos.html') {
    await check('Filtro ' + width, async () => {
      const filters = page.locator('button[data-filter]')
      const visible = () => page.locator('main a:visible').evaluateAll(nodes => [...new Set(nodes.map(n => n.pathname))])
      const before = await visible()
      await filters.nth(1).click()
      await pause(450)
      const after = await visible()
      assert(after.length > 0 && after.length < before.length)
      await filters.first().click()
      await pause(450)
      assert.deepEqual(await visible(), before)
      return { before, after }
    })
  }
  if (route === '/horizonte.html') {
    await check('Comparador ' + width, async () => {
      const range = page.locator('input[type=range]').first()
      await range.scrollIntoViewIfNeeded()
      await range.press('Home')
      const min = await range.inputValue()
      await pause(350)
      await capture(page, 'min-' + width)
      await range.press('End')
      const max = await range.inputValue()
      assert(Number(max) > Number(min))
      await pause(350)
      await capture(page, 'max-' + width)
      return { min, max }
    })
  }
  if (route === '/contacto.html') {
    await check('Simulación sin envío ' + width, async () => {
      const form = page.locator('form').first()
      const submit = form.locator('button[type=submit],button:not([type]),input[type=submit]').first()
      const requests = []
      page.on('request', req => requests.push(req.url()))
      await submit.click()
      assert(await form.evaluate(el => !el.checkValidity()))
      for (const name of ['tipo', 'presupuesto', 'ubicacion']) {
        await form.locator('select[name=' + name + ']').selectOption({ index: 1 })
      }
      await form.locator('textarea').fill('Escenario ficticio de prueba')
      await submit.click()
      await pause(450)
      const feedback = await page.locator('[role=status]:visible').first().innerText()
      assert(feedback.trim())
      assert.deepEqual(requests, [])
      await capture(page, 'confirmacion-' + width)
      return { feedback, requests }
    })
  }
}
try {
  for (const [width, height, js, reducedMotion] of [
    [1440, 900, true, 'no-preference'], [768, 1024, true, 'no-preference'],
    [390, 844, true, 'reduce'], [390, 844, false, 'reduce']
  ]) {
    const context = await browser.newContext({ baseURL, viewport: { width, height }, javaScriptEnabled: js, reducedMotion, serviceWorkers:'block' })
    await context.route('**/*', route => {
      const req = route.request()
      if (req.method() === 'GET' && req.url().startsWith(baseURL)) return route.continue()
      issue('Petición bloqueada', req.url())
      return route.abort()
    })
    if (js) await context.addInitScript(observe)
    const page = await context.newPage()
    page.setDefaultTimeout(4000)
    page.on('pageerror', error => issue(page.url(), error))
    page.on('response', res => { if (res.status() >= 400) issue(res.url(), res.status()) })
    for (const route of routes) {
      try {
        await audit(page, route, width, js)
        if (js) await exercise(page, route, width)
        if (js && width === 390 && route === '/') {
          const motion = await page.evaluate(() => ({
            reduce: matchMedia('(prefers-reduced-motion: reduce)').matches,
            fotogramas: window.__movimiento.fotogramas,
            activas: [...window.__movimiento.duraciones]
          }))
          report.interacciones.push({ prueba: 'Movimiento reducido', resultado: motion })
          if (!motion.reduce || !motion.fotogramas || motion.activas.some(ms => ms > 100)) issue(route, 'Animación en modo reducido')
        }
      } catch (error) { issue([route, width, js].join(' '), error) }
    }
    await context.close()
    await comprobarEnlaces(width,js)
    links.clear()
    anchors.clear()
  }
  async function comprobarEnlaces(width,js){
  for (const href of links) {
    const url = new URL(href)
    if (url.origin !== new URL(baseURL).origin) {issue('Enlace externo sin revisar',url.origin);continue}
    const path = url.pathname === '/index.html' ? '/' : url.pathname
    if (/\.(webp|svg)$/.test(path)) {
      const response = await fetch(href,{redirect:'error'})
      const expected = path.endsWith('webp') ? 'image/webp' : 'image/svg+xml'
      const ok = response.ok && response.headers.get('content-type') === expected && (await response.arrayBuffer()).byteLength>0
      report.enlaces.push({ href, ok, width, js })
      if (!ok) issue('Recurso inválido', href)
      continue
    }
    const ok = anchors.has(path) && (!url.hash || anchors.get(path).has(decodeURIComponent(url.hash.slice(1))))
    report.enlaces.push({ href, ok, width, js })
    if (!ok) issue('Destino desconocido', href)
  }
  }
} finally {
  await browser.close()
  await writeFile(join(folder, 'browser.json'), JSON.stringify(report, null, 2))
  console.log(report.paginas.length, 'páginas examinadas.', report.errores.length, 'errores.')
  if (report.errores.length) process.exitCode = 1
}
