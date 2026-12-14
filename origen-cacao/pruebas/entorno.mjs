import assert from 'node:assert/strict'
import {mkdirSync, writeFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {join} from 'node:path'

const require = createRequire(import.meta.url)
const {WEB_TEST_URL: baseURL, WEB_RUN_ID: runId, PLAYWRIGHT_PATH, LOCALAPPDATA} = process.env
assert.match(baseURL, /^http:\/\/127\.0\.0\.1:\d+\/$/)
assert.ok(runId)
let modulePath = PLAYWRIGHT_PATH
if (!modulePath) {
  try { modulePath = require.resolve('playwright') }
  catch { modulePath = join(LOCALAPPDATA, 'npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright') }
}
const {chromium} = require(modulePath)
const dir = 'pruebas/evidencia'
mkdirSync(dir, {recursive: true})

export async function captura(page, nombre, fullPage = false) {
  await page.evaluate(async () => {
    await new Promise(requestAnimationFrame)
    await Promise.allSettled(document.getAnimations()
      .filter(a => a.playState === 'running' && a.effect.getComputedTiming().endTime < 1500)
      .map(a => a.finished))
  })
  return page.screenshot({path: join(dir, nombre + '.jpg'), quality: 88, fullPage})
}

export async function ejecutar(nombre, prueba) {
  const browser = await chromium.launch()
  const errores = []
  const report = {runId, baseURL, navegador: 'Chromium ' + browser.version(), errores}
  async function abrir(width, js = true, reducido = false) {
    const height = ({320: 640, 390: 844, 768: 1024, 1440: 900})[width]
    const context = await browser.newContext({
      viewport: {width, height}, javaScriptEnabled: js, locale: 'es-MX',
      reducedMotion: reducido ? 'reduce' : 'no-preference', serviceWorkers: 'block'
    })
    const fallo = mensaje => errores.push({width, js, mensaje})
    await context.route('**/*', route => {
      const request = route.request()
      if (request.method() === 'GET' && request.url().startsWith(baseURL)) return route.continue()
      fallo('Tráfico bloqueado ' + request.method())
      return route.abort()
    })
    await context.routeWebSocket('**/*', socket => {
      fallo('Conexión bloqueada')
      socket.close()
    })
    const page = await context.newPage()
    page.setDefaultTimeout(5000)
    page.on('pageerror', error => fallo(error.message))
    page.on('response', r => { if (r.status() >= 400) fallo(r.status() + ' ' + r.url()) })
    page.on('console', msg => { if (msg.type() === 'error') fallo(msg.text()) })
    return page
  }
  try {
    await prueba(report, abrir)
    assert.deepEqual(errores, [])
  } finally {
    await browser.close()
    report.fecha = new Date().toISOString()
    writeFileSync(join(dir, nombre + '.json'), JSON.stringify(report, null, 2))
  }
}
