import {createRequire} from 'node:module'
import {mkdirSync, writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const require = createRequire(import.meta.url)
let modulePath = process.env.PLAYWRIGHT_PATH
if (!modulePath) {
  try { modulePath = require.resolve('playwright') }
  catch { modulePath = process.env.LOCALAPPDATA + '/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright' }
}

export const {chromium} = require(modulePath)
export const {WEB_TEST_URL: baseURL, WEB_RUN_ID: runId} = process.env
assert.match(baseURL, /^http:\/\/127\.0\.0\.1:\d+\/$/)
assert(runId)
export const dir = 'pruebas/evidencia/'
mkdirSync(dir, {recursive:true})
export const errores = []
export function guardar(nombre, datos) {
  writeFileSync(dir + nombre + '.json', JSON.stringify({
    baseURL, runId, fecha: new Date(), errores, ...datos
  }, null, 2))
  assert.deepEqual(errores, [])
}

export async function abrir(browser, width, height, js = true) {
  const ctx = await browser.newContext({
    viewport:{width, height}, javaScriptEnabled:js, serviceWorkers:'block',
    reducedMotion:width < 400 ? 'reduce' : 'no-preference'
  })
  await ctx.route('**/*', route => {
    const req = route.request()
    if (req.method() === 'GET' && req.url().startsWith(baseURL)) return route.continue()
    errores.push('Solicitud bloqueada ' + req.url())
    return route.abort()
  })
  const p = await ctx.newPage()
  p.setDefaultTimeout(5000)
  p.on('pageerror', err => errores.push(err.message))
  p.on('console', msg => { if (msg.type() === 'error') errores.push(msg.text()) })
  p.on('response', r => { if (r.status() >= 400) errores.push(r.url()) })
  return p
}
