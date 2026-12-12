import {createRequire} from 'node:module'
import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || (process.env.LOCALAPPDATA ? process.env.LOCALAPPDATA+'/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright':'playwright'))
const baseURL='http://127.0.0.1:4173/'
const browser=await chromium.launch({args:['--disable-webgl']})
const page=await browser.newPage({baseURL,viewport:{width:360,height:800},hasTouch:true})
const checks=[]
const ok=(value,label)=>{assert(value,label);checks.push(label)}
try{
 for(const url of ['/no-existe','/src/main.css','/package.json','/originales/horizonte.png']){
  const r=await page.request.get(url)
  ok(r.status()===404 && (await r.text()).includes('Volver al inicio'),'404 '+url)
 }
 const home=await page.goto('/')
 ok(home.headers()['x-content-type-options']==='nosniff' && home.headers()['x-frame-options']==='DENY','Cabeceras locales')
 ok(await page.locator('meta[http-equiv]').getAttribute('content').then(s=>s.includes("form-action 'none'")&&s.includes("connect-src 'none'")),'CSP de formularios y conexiones')
 const menu=page.getByRole('button',{name:'Menú'})
 await menu.press('Enter')
 await page.keyboard.press('Tab')
 ok(await page.evaluate(()=>document.activeElement.textContent==='Inicio'),'Foco en navegación')
 await page.keyboard.press('Escape')
 ok(await menu.evaluate(b=>b===document.activeElement),'Escape devuelve el foco')
 for(let i=0;i<6;i++){
  const button=page.locator('.thumbs button').nth(i)
  await button.tap()
  ok(await button.getAttribute('aria-label')==='Mostrar '+await page.locator('h1').innerText(),'Miniatura '+(i+1))
  ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Ancho móvil '+(i+1))
 }
 await menu.tap()
 await page.getByRole('link',{name:'Servicios'}).click()
 await page.waitForURL('**/estudio.html#servicios')
 for(const summary of await page.locator('summary').all()){
  if(!await summary.evaluate(el=>el.parentNode.open))await summary.press('Enter')
  ok(await summary.evaluate(el=>el.parentNode.querySelector('p').offsetHeight>0),'Proceso '+await summary.innerText())
 }
 await page.goto('/horizonte.html')
 await page.getByText('Trazo y render').tap()
 const range=page.locator('[type=range]')
 await range.press('ArrowLeft')
 ok(await range.getAttribute('aria-valuetext').then(t=>t.includes('49% trazo')),'Control de trazo')
 await page.locator('.compare').screenshot({path:'pruebas/evidencia/trazo.png'})
 await page.getByText('Noche y día').tap()
 ok(await range.getAttribute('aria-valuetext').then(t=>t.includes('50% noche')),'Restablecimiento nocturno')
 await page.goto('/contacto.html')
 for(const s of await page.locator('select').all())await s.selectOption({index:1})
 await page.getByText('Simular consulta').tap()
 ok((await page.locator('[role=status]').innerText()).includes('Diseño arquitectónico'),'Confirmación incluye el servicio elegido')
 await page.getByText('Nueva consulta').click()
 ok(await page.locator('select').first().inputValue()==='','Reinicio')
 await writeFile('pruebas/evidencia/recorridos.json',JSON.stringify(checks,null,2))
 console.log(checks.length,'comprobaciones satisfactorias')
}finally{await browser.close()}
