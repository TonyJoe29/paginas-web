import {createRequire} from 'node:module'
import {globSync, mkdirSync, writeFileSync} from 'node:fs'
import {join} from 'node:path'
import assert from 'node:assert/strict'

export const baseURL = process.env.WEB_TEST_URL
const runId = process.env.WEB_RUN_ID
assert(runId && /^http:\/\/127\.0\.0\.1:\d+\/$/.test(baseURL))
export const dir = 'pruebas/evidencia'
mkdirSync(dir, {recursive:true})
const require = createRequire(import.meta.url)
const cache = join(process.env.LOCALAPPDATA || '.', 'npm-cache', '_npx')
const path = process.env.PLAYWRIGHT_PATH || (() => {
  try { return require.resolve('playwright') }
  catch {
    const hit=globSync('*/node_modules/playwright',{cwd:cache})[0]
    return hit && join(cache,hit)
  }
})()
assert(path, 'Indica PLAYWRIGHT_PATH')
export const {chromium} = require(path)
export const browser = await chromium.launch()
export const errores = []
export function guardar(nombre, datos) {
  writeFileSync(join(dir, nombre+'.json'), JSON.stringify({
    baseURL, runId, fecha:new Date().toISOString(), navegador:browser.version(), errores, ...datos
  },null,2))
  assert.deepEqual(errores,[])
}

export async function pagina(width, js=true, reducedMotion='no-preference') {
  const context = await browser.newContext({
    viewport:{width,height:width<768?844:900}, hasTouch:width<768, javaScriptEnabled:js,
    reducedMotion, serviceWorkers:'block'
  })
  await context.route('**/*',route=>{
    const req = route.request()
    if (req.method()==='GET' && req.url().startsWith(baseURL)) return route.continue()
    errores.push(req.method()+' '+req.url())
    return route.abort()
  })
  const p = await context.newPage()
  p.setDefaultTimeout(15000)
  p.on('console',m=>{
    if(m.type()==='error'&&!(m.location().url.endsWith('/cn-0.webp')&&m.text().includes('ERR_FAILED')))errores.push(m.text())
  })
  p.on('pageerror',e=>errores.push(e.message))
  p.on('response',r=>{if(!r.ok())errores.push(r.status()+' '+r.url())})
  return p
}
