const {chromium}=require(process.env.PLAYWRIGHT_PATH)
const fs=require('fs')
const {pathToFileURL}=require('url')
const assert=require('assert')
;(async()=>{
 const b=await chromium.launch()
 const errors=[],stats=[]
 try{
 const page=await b.newPage({javaScriptEnabled:false,reducedMotion:'reduce'})
 page.on('pageerror',e=>errors.push(String(e)))
 const snap=async file=>{await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.querySelectorAll('section img')].filter(i=>i.offsetWidth).map(i=>i.decode()))});await page.screenshot({path:'pruebas/'+file+'.jpg',quality:90,fullPage:true})}
 for(const [id,action,detail] of [['01','planta0','corte'],['02','patio','puente'],['03','nivel1','planta1']]){
 const root=pathToFileURL(require('path').resolve(id+'.html')).href
 for(const w of [1440,390,320,768]){
 await page.setViewportSize({width:w,height:w===1440?900:w===768?1024:844})
 await page.goto(root)
 if(w===1440||w===390)await snap(id+'-'+w+'-inicio')
 await page.keyboard.press('Tab')
 assert(await page.locator('a:focus').count())
 if(id==='03'){
 await page.locator('#unir').focus()
 await page.keyboard.press('Space')
 assert(await page.locator('#unir').isChecked())
 }
 for(const [key,dest] of [['accion',action],['detalle',detail],['perfil','perfil']]){
 if(key!=='perfil')await page.locator('section:visible a[href="#'+dest+'"]').first().focus()
 else await page.locator('section:visible header a[href="#perfil"]').focus()
 await page.keyboard.press('Enter')
 await page.waitForURL('**#'+dest,{timeout:2500})
 if(w===1440||w===390)await snap(id+'-'+w+'-'+key)
 }
 await page.goBack()
 assert(page.url().endsWith('#'+detail))
 const report=await page.evaluate(()=>{
 const result=[]
 for(const factor of [1,2]){
 document.documentElement.style.fontSize=factor*100+'%'
 for(const s of document.querySelectorAll('body>section')){
 s.style.display='block'
 if(s.scrollWidth>innerWidth+1)result.push([factor,s.id,s.scrollWidth,innerWidth])
 for(const a of s.querySelectorAll('a[href^="#"]'))if(!document.querySelector(a.hash))result.push(a.href)
 s.style.display=''
 }
 }
 return result
 })
 if(report.length)errors.push([id,w,...report])
 stats.push([id,w,action,detail,'perfil','atrás'])
 }
 }
 console.log(JSON.stringify(errors).slice(0,1200))
 fs.writeFileSync('pruebas/pruebas.json',JSON.stringify({chromium:b.version(),stats,errors},null,2))
 if(errors.length)process.exitCode=1
 }finally{await b.close()}
})()
