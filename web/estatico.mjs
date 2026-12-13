// Adaptador para las dos páginas sin compilación. Ejecutar desde la raíz Git.
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {readFileSync, mkdirSync, writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {revisarHTML,revisarArchivo,validarEvidencia} from './controles.mjs'
const require=createRequire(import.meta.url)
const {chromium}=require(process.env.PLAYWRIGHT_PATH || 'playwright')
const site=process.argv[2], phase=process.argv[3]
assert(['tacos-luis-del-verde','kaizen-pilates'].includes(site))
assert(['antes','despues'].includes(phase))
const taco=site==='tacos-luis-del-verde'
const files=['index.html','estilo.css',...(taco?['tacos.jpg','anton.woff2']:['movimiento.jpg'])]
const inputs=new Map(), hash=createHash('sha256')
const dir=join(site,'docs',phase)
mkdirSync(dir,{recursive:true})
for(const f of files){
  const data=readFileSync(join(site,f))
  revisarArchivo(f,/html|css/.test(f)?data.toString():'')
  if(f.endsWith('html'))revisarHTML(data.toString())
  assert(data.length>0 && data.length<(f.endsWith('jpg')?500000:50000))
  hash.update(f).update(data)
  inputs.set('/'+f,data)
}
const mime={html:'text/html; charset=utf-8',css:'text/css',jpg:'image/jpeg',woff2:'font/woff2'}
const server=createServer((req,res)=>{
  const key=req.url==='/'?'/index.html':req.url
  if(req.method!=='GET'||!inputs.has(key))return res.writeHead(404).end()
  res.writeHead(200,{'Content-Type':mime[key.split('.').pop()],'X-Content-Type-Options':'nosniff'}).end(inputs.get(key))
})
const browser=await chromium.launch()
try{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const baseURL='http://127.0.0.1:'+server.address().port+'/'
  const runId=hash.digest('hex')
  const report={runId,baseURL,fecha:new Date(),navegador:browser.version(),bytes:[...inputs.values()].reduce((n,b)=>n+b.length,0),paginas:[],enlaces:[],errores:[],interacciones:[]}
  const checks=[], errores=report.errores
  const destinations=taco?['https://www.google.com/maps/search/?api=1&query=Tacos+Luis+Del+Verde+Mazatl%C3%A1n&query_place_id=ChIJGYextZhTn4YR7TsDkWPEmlk','tel:+526699328736']:['https://www.google.com/maps/search/?api=1&query=Kaizen+Pilates+Mazatl%C3%A1n&query_place_id=ChIJHUmqJWqrmIYRpmstAVa_GsE','tel:+526692303483','https://www.instagram.com/kaizenpilatesmzt/']
  for(const [width,height,js] of [[1440,900,true],[768,1024,true],[390,844,true],[320,720,true],[390,844,false]]){
    const reduced=width<400
    const context=await browser.newContext({viewport:{width,height},javaScriptEnabled:js,reducedMotion:reduced?'reduce':'no-preference',serviceWorkers:'block'})
    await context.route('**/*',route=>{
      const r=route.request()
      if(r.method()==='GET'&&r.url().startsWith(baseURL))return route.continue()
      errores.push(r.url())
      return route.abort()
    })
    const page=await context.newPage()
    page.on('pageerror',e=>errores.push(e.message))
    page.on('console',msg=>{if(msg.type()==='error')errores.push(msg.text())})
    await page.addInitScript(()=>{
      window.cls=0
      new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.cls+=e.value}).observe({type:'layout-shift',buffered:true})
      new PerformanceObserver(list=>{window.lcp=list.getEntries().at(-1).startTime}).observe({type:'largest-contentful-paint',buffered:true})
    })
    await page.goto(baseURL)
    await page.evaluate(()=>document.fonts.ready)
    await page.waitForTimeout(550)
    const info=await page.evaluate(()=>({
      ancho:document.documentElement.scrollWidth,lcpMs:window.lcp,cls:window.cls,
      alt:document.querySelector('img').alt,imagen:document.querySelector('img').naturalWidth,
      destinos:[...document.links].map(a=>a.getAttribute('href')),
      pequenos:[...document.querySelectorAll('a,summary')].filter(a=>a.getBoundingClientRect().height<24).map(a=>a.innerText)
    }))
    if(phase==='despues'){
      assert.deepEqual(info.pequenos,[])
      const notice=page.getByText(/Concepto independiente/i)
      assert((await notice.boundingBox()).y<height)
      if(!taco)assert.equal(await page.locator('#visita a').first().getAttribute('href'),destinations[1])
    }
    assert(info.imagen && info.alt && info.ancho<=width)
    assert.equal(await page.locator('h1').count(),1)
    assert((await page.innerText('body')).toLowerCase().includes('sitio no oficial'))
    report.paginas.push({ruta:'/',width,js,...info})
    for(const url of destinations)assert(info.destinos.includes(url))
    for(const href of info.destinos){
      const ok=href.startsWith('#')?await page.locator(href).count()===1:destinations.includes(href)
      report.enlaces.push({width,js,href,ok})
      assert(ok)
    }
    if(js && [1440,390].includes(width))await page.screenshot({path:join(dir,width+'.jpg'),quality:84,fullPage:true})
    if(js&&reduced)await page.evaluate(()=>{
      window.samples={reduce:matchMedia('(prefers-reduced-motion:reduce)').matches,fotogramas:0,activas:[]}
      requestAnimationFrame(function tick(){
        samples.fotogramas++
        for(const a of document.getAnimations())samples.activas.push(a.effect.getTiming().duration)
        requestAnimationFrame(tick)
      })
    })
    const targets=await page.locator('a,summary').count()
    for(let i=0;i<targets;i++){
      await page.keyboard.press('Tab')
      assert(await page.evaluate(()=>document.activeElement.matches('a:focus-visible,summary:focus-visible')&&getComputedStyle(document.activeElement).outlineStyle!=='none'))
    }
    for(const id of taco?['carta','horario','visita']:['estudio','visita']){
      await page.locator('nav a[href="#'+id+'"]').click()
      await page.waitForURL(baseURL+'#'+id)
      await page.waitForFunction(id=>{const r=document.getElementById(id).getBoundingClientRect();return r.top<innerHeight&&r.bottom>0},id)
    }
    if(phase==='despues'){
      await page.locator(taco?'.letras .boton':'.circulo').click()
      await page.waitForURL(baseURL+(taco?'#carta':'#clases'))
    }
    for(const summary of await page.locator('summary').all()){
      await summary.focus()
      await page.keyboard.press('Enter')
      const panel=summary.locator('+ p')
      assert(await panel.isVisible())
      await page.waitForTimeout(270)
      await page.keyboard.press('Space')
      assert(!(await panel.isVisible()))
    }
    if(taco)assert.equal(await page.locator('#carta li').count(),5)
    await page.locator('footer a').click()
    await page.waitForURL(baseURL+'#inicio')
    if(phase==='despues')await page.waitForFunction(()=>scrollY<=1,null,{timeout:3000})
    if(js&&reduced){
      const resultado=await page.evaluate(()=>window.samples)
      assert(resultado.activas.length===0)
      report.interacciones.push({prueba:'Movimiento reducido',width,resultado})
    }
    checks.push('Navegación, destinos, foco y desplegables '+width+' JS='+js)
    await context.close()
  }
  for(const [path,method] of [['docs/','GET'],['../package.json','GET'],['','POST']]){
    assert.equal((await fetch(baseURL+path,{method})).status,404)
    checks.push(method+' /'+path+' rechazado')
  }
  if(phase==='despues')checks.push('Aviso en portada, acceso principal, regreso y altura mínima de 24 px')
  const cfg={rutas:['/'],presupuesto:{lcp:2500,cls:0.1},recorridos:['GET /docs/ rechazado','POST / rechazado','Navegación, destinos, foco y desplegables 390 JS=false']}
  const result=validarEvidencia(report,{baseURL,runId,checks},cfg)
  writeFileSync(join(dir,'resultado.json'),JSON.stringify({...report,checks,result},null,2)+'\n')
  console.log(site,phase,result,report.bytes,report.paginas.map(p=>p.pequenos))
}finally{
  await browser.close()
  server.close()
}
