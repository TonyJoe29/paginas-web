const {chromium}=require(process.env.PLAYWRIGHT_PATH || 'playwright')
const assert=require('node:assert/strict')
const url=require('url').pathToFileURL(__dirname+'/estudio.html').href
const fs=require('fs')
;(async()=>{
 const b=await chromium.launch()
 try{
 const log=[]
 for(const width of [390,1440,320,768]){
 const p=await b.newPage({viewport:{width,height:width<600?844:900},reducedMotion:'reduce'})
 p.setDefaultTimeout(2500)
 p.on('pageerror',err=>console.error(err))
 const check=async name=>{
 const size=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth])
 if(size[0]>width)console.error(name,size)
 assert(await p.locator('img').evaluate(async i=>{await i.decode();return i.naturalWidth===1200}))
 log.push([name,...size])
 if([390,1440].includes(width))await p.screenshot({path:__dirname+'/'+name+'.jpg',quality:86})
 }
 for(let r of 'ABC'){
 const key=r+width
 await p.goto(url+'?'+r)
 await check(key)
 if(r==='B'){
 await p.locator('nav a').press('Enter');await p.locator('.opciones').waitFor();assert(await p.locator('h1').evaluate(e=>document.activeElement===e));await p.goBack();await p.locator('.indice a').first().click()
 await check(key+'-detalle')
 for(let i=0;i<4;i++)await p.locator('.pasos a').last().click()
 }else if(r==='A')await p.locator('.portada .accion').click()
 await p.locator('.opciones a').last().click()
 if(r!=='B')await check(key+'-detalle')
 await p.locator('.detalle button').click()
 await p.locator('form button').click()
 await check(key+'-consulta')
 assert.match(await p.locator('textarea').inputValue(),/dúo/)
 await p.locator('textarea').press('End');await p.locator('textarea').press('Control+End');await p.keyboard.type(' Solo por la tarde.');await p.locator('#editar').click()
 await p.locator('input').first().check()
 await p.locator('form button').click()
 assert.match(await p.locator('textarea').inputValue(),/privada.*Solo por la tarde/)
 await p.keyboard.press('Escape')
 await p.locator('.marca').click()
 await p.locator('.detalle').waitFor({state:'detached'});await p.locator('.visita').press('Enter')
 await p.locator('form button').press('Enter')
 assert.match(await p.locator('#error').innerText(),/Elige/)
 await p.keyboard.press('Space')
 await p.locator('form button').press('Enter')
 assert(await p.locator('textarea').isVisible())
 await p.keyboard.press('Escape')
 assert(await p.locator('.visita').evaluate(e=>document.activeElement===e))
 }
 await p.close()
 }
 fs.writeFileSync(__dirname+'/resultados.json',JSON.stringify({chromium:b.version(),vistas:log},null,2))
 console.log(log.length,'vistas')
 }finally{await b.close()}
})()
