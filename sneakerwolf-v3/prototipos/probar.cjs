const {chromium}=require(process.env.PLAYWRIGHT_PATH)
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict'),fs=require('node:fs')
const dir='originales/pruebas/',pref=process.argv.includes('--antes')?'antes-':''
const resultados=[]
async function probar(b,r,w){
 const small=w<=390,errores=[]
 const p=await b.newPage({viewport:{width:w,height:small?844:900},hasTouch:small,reducedMotion:small?'reduce':'no-preference'})
 p.on('pageerror',e=>errores.push(e.message))
 p.on('request',req=>{if(!req.url().startsWith('file:'))errores.push('No local')})
 p.setDefaultTimeout(3500)
 const go=s=>small?p.locator(s).first().tap():p.locator(s).first().press('Enter')
 const action=a=>go('[data-accion="'+a+'"]')
 const snap=async name=>{
  await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())))
  if(w===390||w===1440)await p.screenshot({path:dir+pref+r+w+name+'.jpg',quality:89,fullPage:true})
  for(const escala of [100,200]){
   await p.evaluate(n=>document.documentElement.style.fontSize=n+'%',escala)
   if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))errores.push(name+' '+escala+'%')
   if((w===320||w===768)&&name==='inicio'&&escala===200)await p.screenshot({path:dir+pref+r+w+'texto.jpg',quality:84,fullPage:true})
  }
  await p.evaluate(()=>document.documentElement.style.fontSize='')
 }
 try{
  await p.goto(pathToFileURL('prototipos/'+r+'.html').href)
  await p.waitForSelector('header nav');await snap('inicio')
  if(r==='a'){
   await action('rapido');await p.waitForSelector('dialog[open]');await p.keyboard.press('Escape')
   assert.equal(await p.evaluate(()=>document.activeElement.dataset.accion),'rapido')
   await action('rapido');await go('dialog [data-t="25"]');await action('agregar')
   await go('dialog a[href="#bolsa"]');await action('quitar')
   await p.waitForSelector('text=Tu bolsa está vacía.');await go('.firma');await p.waitForSelector('.rapido')
  }
  if(r==='b'){
   await go('.serie a');await p.waitForSelector('.pieza');await action('volver');await p.waitForSelector('.serie')
  }
  if(r==='c'){
   assert.equal(await p.locator('[data-accion=quitarTalla]').count(),0)
   await p.selectOption('[data-lado="1"]','y');assert.equal(await p.inputValue('[data-lado="0"]'),'j')
   await go('[data-t="26"]');assert.equal(await p.locator('.pares a[href="#pieza-j"]').count(),0);await action('quitarTalla')
  }
  await go('nav a');await p.waitForSelector('#resultados');await snap('catalogo')
  await p.fill('input','nada');await go('#resultados button')
  await p.selectOption('#categoria','Tenis')
  await p.fill('input','jórdan')
  if(r==='c')await go('.fila summary')
  await go('#resultados a');await p.waitForSelector('.pieza');await snap('ficha')
  await action('ampliar');await p.waitForSelector('.zoom');await p.keyboard.press('Escape')
  await action('volver');await p.waitForSelector('input')
  assert.equal(await p.inputValue('input'),'jórdan')
  if(r==='c')await go('.fila summary')
  await go('#resultados a');await p.waitForSelector('.pieza')
  await action('agregar');assert.match(await p.innerText('.stock'),/Elige/)
  await p.locator('[data-t="26"]').press('Enter');assert.match(await p.innerText('.stock'),/agotada/)
  await go('[data-t="25"]');await action('agregar')
  await p.waitForSelector('#metodo');await p.reload();await p.waitForSelector('#metodo')
  await action('mas');await p.waitForSelector('[data-accion=mas]:disabled')
  assert.match(await p.innerText('.total'),/7,980/)
  await action('menos');await p.waitForSelector('[data-accion=menos]:disabled')
  await p.selectOption('#metodo','expres')
  assert.match(await p.innerText('.total'),/4,239/)
  await snap('bolsa')
  if(small)assert.equal(await p.locator('aside .cta').evaluate(el=>getComputedStyle(el).transitionDuration),'0s')
  await p.selectOption('#metodo','local');assert.match(await p.innerText('.total'),/3,990/)
  await go('aside a');await action('confirmar')
  await p.waitForSelector('h1:has-text("Compra simulada completa")')
  assert.deepEqual(await p.evaluate(()=>[estado.stock.j25,estado.pedidos.length]),[1,1])
  await go('nav a');await p.waitForSelector('#resultados')
  await p.selectOption('#categoria','Sandalias');await p.fill('input','')
  if(r==='c')await go('.fila summary')
  await go('#resultados a');await go('[data-t="25"]');await action('agregar')
  await p.waitForSelector('#metodo');await p.selectOption('#metodo','normal')
  assert.match(await p.innerText('.total'),/2,339/)
  await action('quitar');await p.waitForSelector('text=Tu bolsa está vacía.')
  const alt=await b.newPage({viewport:{width:w,height:844},javaScriptEnabled:false})
  await alt.goto(pathToFileURL('prototipos/'+r+'.html').href)
  assert.equal(await alt.locator('noscript a').count(),3);await alt.close()
  await p.route('**/DD8WR1Op06-.jpg',q=>q.abort())
  await p.goto(pathToFileURL('prototipos/'+r+'.html').href+'#pieza-j')
  await p.reload();await p.waitForSelector('.ausente')
  assert(await p.isVisible('[data-accion=agregar]'))
 }catch(e){errores.push(e.message.slice(0,230))}
 resultados.push({r,w,errores});await p.close()
}
;(async()=>{
 const b=await chromium.launch()
 try{
 for(const w of pref?[390,1440]:[390,1440,320,768])await Promise.all([...('abc')].map(r=>probar(b,r,w)))
 const log={version:b.version(),resultados}
 console.log(JSON.stringify(log))
 fs.writeFileSync('docs/creative/'+(pref?'antes':'despues')+'.json',JSON.stringify(log,null,2))
 if(resultados.some(x=>x.errores.length))process.exitCode=1
 }finally{await b.close()}
})()
