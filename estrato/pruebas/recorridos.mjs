import {chromium} from './motor.mjs'
import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
const baseURL=process.env.WEB_TEST_URL || 'http://127.0.0.1:4183/'
assert.match(baseURL,/^http:\/\/127\.0\.0\.1:\d+\/$/)
const browser=await chromium.launch({args:['--disable-webgl']})
const page=await browser.newPage({baseURL,viewport:{width:360,height:800},hasTouch:true,serviceWorkers:'block'})
let bloqueadas=0
await page.context().route('**/*',route=>{
 const req=route.request()
 if(req.method()==='GET' && req.url().startsWith(baseURL))return route.continue()
 bloqueadas++
 return route.abort()
})
const checks=[]
const ok=(value,label)=>{assert(value,label);checks.push(label)}
try{
 for(const url of ['/no-existe','/src/main.css','/package.json','/privado.ps1']){
  const r=await page.request.get(url)
  ok(r.status()===404 && (await r.text()).includes('Volver al inicio'),'404 '+url)
 }
 const home=await page.goto('/')
 ok(home.headers()['x-content-type-options']==='nosniff' && home.headers()['x-frame-options']==='DENY','Cabeceras locales')
 ok(await page.locator('meta[http-equiv=Content-Security-Policy]').getAttribute('content').then(s=>s.includes("form-action 'none'")&&s.includes("connect-src 'none'")),'CSP de formularios y conexiones')
 page.setDefaultTimeout(5000)
 for(const pattern of [/Estudiantes/i,/Urbina/i,/Acuario/i]){
   await page.locator('#next').tap()
   await page.waitForFunction(s=>new RegExp(s,'i').test(document.querySelector('#title').textContent),pattern.source)
   await page.waitForTimeout(900)
 }
 ok(true,'Tres escenas y retorno')
 for(const [buttons,output,label] of [['#years button','#history','Cronología'],['#patios button','#air','Patios']]){
   const group=page.locator(buttons)
   const distinct=new Set()
   for(const item of await group.all()){
     await item.tap()
     await page.waitForTimeout(450)
     const text=(await page.locator(output).innerText()).trim()
     assert(text)
     distinct.add(text)
   }
   ok(distinct.size>1 && distinct.size===await group.count(),label)
 }
 for(let i=3;i<=8;i++){
   const tab=page.locator('.casa-tabs button').nth(i-3)
   await tab.press('Enter')
   const sheet=page.locator('#casa-hoja')
   await sheet.evaluate(img=>img.decode())
   ok(await tab.getAttribute('aria-pressed')==='true' && (await sheet.getAttribute('src')).endsWith('casa-'+i+'.svg'),'Lámina '+i)
 }
 await page.locator('#casa-mas').tap()
 ok(await page.locator('#casa-zoom').innerText()==='150 %' && await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Ampliación contenida')
 await page.locator('#casa-zoom').tap()
 ok(await page.locator('#casa-zoom').innerText()==='100 %','Restablecer escala')
 const service=page.locator('#service'), result=page.locator('#result')
 ok(await service.evaluate(el=>el.required && !el.validity.valid),'Servicio obligatorio')
 await service.selectOption({index:1})
 await page.locator('#simulate').tap()
 await result.waitFor({state:'visible'})
 ok((await result.innerText()).trim().length>0,'Confirmación de consulta')
 await page.locator('#reset').tap()
 ok(await service.inputValue()==='','Reinicio')
 ok(bloqueadas===0,'Sin peticiones externas ni envío')
 const salida=process.env.WEB_RUN_ID ? {runId:process.env.WEB_RUN_ID,baseURL,checks} : checks
 await writeFile('pruebas/evidencia/recorridos.json',JSON.stringify(salida,null,2))
 console.log(checks.length,'comprobaciones satisfactorias')
}finally{await browser.close()}

