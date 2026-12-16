import {createRequire} from 'node:module'
import {writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const require=createRequire(import.meta.url)
const {chromium}=require(process.env.PLAYWRIGHT_PATH || 'playwright')
export const baseURL=process.env.WEB_TEST_URL
assert.match(baseURL,/^http:\/\/127\.0\.0\.1:\d+\/$/)
export const browser=await chromium.launch()
export const errores=[]
export const guardar=(archivo,datos)=>{
  writeFileSync('pruebas/evidencia/'+archivo+'.json',JSON.stringify({
    runId:process.env.WEB_RUN_ID,baseURL,fecha:new Date().toISOString(),navegador:browser.version(),errores,...datos
  },null,2))
  assert.deepEqual(errores,[])
}
export async function abrir(width,js=true,extra={}){
  const page=await browser.newPage({viewport:{width,height:width<500?844:900},javaScriptEnabled:js,
    hasTouch:width<500,serviceWorkers:'block',...extra})
  page.setDefaultTimeout(4500)
  page.on('pageerror',e=>errores.push(e.message))
  page.on('request',r=>{
    if (!r.url().startsWith(baseURL)||r.method()!=='GET') errores.push('Petición inesperada '+r.url())
  })
  page.on('response',r=>{if(r.status()>=400) errores.push(r.url())})
  await page.addInitScript(()=>{
    window.medidas={cls:0,lcpMs:0}
    new PerformanceObserver(list=>{
      for(const e of list.getEntries())if(!e.hadRecentInput)window.medidas.cls+=e.value
    }).observe({type:'layout-shift',buffered:true})
    new PerformanceObserver(list=>{
      window.medidas.lcpMs=list.getEntries().at(-1).startTime
    }).observe({type:'largest-contentful-paint',buffered:true})
  })
  return page
}
