import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

export const { WEB_TEST_URL: baseURL, WEB_RUN_ID: runId } = process.env
assert.match(baseURL, /^http:\/\/127\.0\.0\.1:\d+\/$/)
assert(runId)
const require = createRequire(import.meta.url)
const cache = join(process.env.LOCALAPPDATA || '', 'npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright')
let modulo = process.env.PLAYWRIGHT_PATH
if (!modulo) {
  try { modulo = require.resolve('playwright') } catch { modulo = cache }
}
export const { chromium } = require(modulo)
export const dir = 'pruebas/evidencia'
mkdirSync(dir, { recursive: true })
export const errores = []
export function guardar(nombre, datos) {
  const registro = { runId, baseURL, fecha: new Date().toISOString(), errores, ...datos }
  writeFileSync(join(dir, nombre + '.json'), JSON.stringify(registro, null, 2))
  assert.deepEqual(errores, [])
}

export async function ventana(browser, width, height, js = true) {
  const context = await browser.newContext({
    viewport: { width, height }, javaScriptEnabled: js, serviceWorkers: 'block'
  })
  await context.route('**/*', route => {
    const req = route.request()
    if (req.method() === 'GET' && req.url().startsWith(baseURL)) return route.continue()
    errores.push('Petición bloqueada')
    return route.abort()
  })
  context.on('response', r => { if (!r.ok()) errores.push('HTTP ' + r.status()) })
  context.on('requestfailed', () => errores.push('Falló una solicitud'))
  const page = await context.newPage()
  page.setDefaultTimeout(5000)
  page.on('pageerror', e => errores.push(e.message))
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()) })
  return page
}

export const servicios = [['Corte', 200, 30], ['Barba', 160, 30], ['Corte y barba', 350, 60]]
export function validarServicio(texto, [nombre, precio, minutos]) {
  const visible = texto.replace(/\s+/g, ' ').toLowerCase()
  assert(visible.includes(nombre.toLowerCase()), visible)
  assert(visible.replaceAll(' ', '').includes('$' + precio), visible)
  assert(visible.includes(minutos + ' min'), visible)
}
