import { createRequire } from 'node:module'
import { mkdirSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright')
export const runId = process.env.WEB_RUN_ID
export const baseURL = process.env.WEB_TEST_URL
assert.match(baseURL, /^http:\/\/127\.0\.0\.1:\d+\/$/)
export const errores = []
export const dir = 'pruebas/evidencia/'
mkdirSync(dir, {recursive:true})
export const browser = await chromium.launch()

export async function abrir(width, js=true, reduce=false) {
  const p = await browser.newPage({
    viewport:{width,height:width <= 390 ? 844 : 900},
    javaScriptEnabled:js, reducedMotion:reduce ? 'reduce' : 'no-preference'
  })
  p.setDefaultTimeout(5000)
  p.on('pageerror', err => errores.push(err.message))
  p.on('response', res => {
    if (!res.ok()) errores.push(res.status() + ' ' + new URL(res.url()).pathname)
  })
  await p.route('**/*', route => {
    const req = route.request()
    if (req.url().startsWith(baseURL) && req.method() === 'GET') return route.continue()
    errores.push('Petición no local o envío')
    return route.abort()
  })
  return p
}

export function registrar(nombre, datos) {
  writeFileSync(dir + nombre + '.json', JSON.stringify({
    runId, baseURL, fecha:new Date().toISOString(), navegador:browser.version(), errores, ...datos
  }, null, 2))
  assert.deepEqual(errores, [])
}
