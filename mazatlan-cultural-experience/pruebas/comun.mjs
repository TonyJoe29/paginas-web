import {createRequire} from 'node:module'
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
export const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright')
export const baseURL=process.env.WEB_TEST_URL, runId=process.env.WEB_RUN_ID
assert.match(baseURL,/^http:\/\/127\.0\.0\.1:\d+\/$/)
export const {rutas,presupuesto}=JSON.parse(readFileSync('web.json'))
export const dir='pruebas/evidencia'
mkdirSync(dir,{recursive:true})
export function guardar(nombre,data){
  writeFileSync(dir+'/'+nombre+'.json',JSON.stringify({baseURL,runId,fecha:new Date().toISOString(),...data},null,2))
}
export async function vista(browser,width,js,errores){
  const context=await browser.newContext({baseURL,javaScriptEnabled:js,serviceWorkers:'block',viewport:{width,height:900},reducedMotion:width<=390?'reduce':'no-preference'})
  await context.route('**/*',route=>{
    const req=route.request()
    if(req.method()==='GET'&&req.url().startsWith(baseURL))return route.continue()
    errores.push('Destino bloqueado')
    return route.abort()
  })
  const p=await context.newPage()
  p.setDefaultTimeout(4500)
  p.on('pageerror',e=>errores.push(e.message))
  p.on('response',r=>{if(!r.ok()) errores.push(r.url())})
  p.on('console',m=>{if(m.type()==='error')errores.push(m.text())})
  return p
}
