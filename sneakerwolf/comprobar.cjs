// Ejecutar desde sneakerwolf. PLAYWRIGHT_PATH apunta al módulo externo del catálogo.
const {chromium}=require(process.env.PLAYWRIGHT_PATH || 'playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const base='http://127.0.0.1:8157/'
const dir='docs/creative/'
;(async()=>{
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']})
 const log=[],errors=[]
 try{
  console.log(b.version())
  for(const width of [390,1440,320,768]){
   const mobile=width<800
   const p=await b.newPage({viewport:{width,height:mobile?844:900},hasTouch:mobile,reducedMotion:'reduce'})
   p.setDefaultTimeout(9000)
   p.on('pageerror',e=>errors.push(e.message))
   await p.route('**/*',r=>{
     const q=r.request()
     if(q.method()==='GET'&&q.url().startsWith(base))return r.continue()
     errors.push(q.url());return r.abort()
   })
   for(let i=1;i<=3;i++){
    const path=base+'ruta'+i+'.html'
    await p.mouse.move(0,0)
    await p.goto(path)
    await p.waitForLoadState('networkidle')
    const bytes=await p.evaluate(()=>[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].reduce((n,e)=>n+e.encodedBodySize,0))
    const row={width,i,bytes}
    assert(bytes<750000)
    const capture=async state=>{
     if(width===390||width===1440){
      await p.mouse.move(0,0)
      await p.evaluate(()=>Promise.all([...document.images].filter(x=>x.getBoundingClientRect().top<innerHeight).map(x=>x.decode())))
      await p.screenshot({path:dir+'ruta'+i+'-'+width+'-'+state+'.png'})
     }
    }
    await capture('inicio')
    if(width===768||width===320)await p.screenshot({path:dir+'ruta'+i+'-'+width+'-inicio.png'})
    for(const factor of [200,100]){
     await p.evaluate(n=>document.documentElement.style.fontSize=n+'%',factor)
     assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
    }
    await p.locator('nav a[href="#tenis"]').press('Enter')
    const choose=async id=>p.locator('[data-id="'+id+'"]').press('Enter')
    await choose('suela')
    await choose('perfil')
    await p.goBack()
    await p.waitForSelector('[data-id=suela][aria-pressed=true]')
    assert(await p.evaluate(()=>document.getAnimations().length===0))
    await choose('lado')
    if(width===390||width===1440){
     const t=Date.now()
     await p.locator('.load').press('Enter')
     await p.waitForSelector('.live canvas')
     const c=p.locator('canvas')
     await c.scrollIntoViewIfNeeded()
     row.msHastaControl=Date.now()-t
     const before=await c.screenshot()
     await c.press('ArrowLeft')
     await c.press('ArrowUp')
     await p.waitForTimeout(150)
     assert(!before.equals(await c.screenshot()))
     const {x,y,width:w,height:h}=await c.boundingBox()
     await p.mouse.move(x+w*.5,y+h*.5);await p.mouse.down();await p.mouse.move(x+w*.57,y+h*.52,{steps:3});await p.mouse.up()
     assert.equal(await p.locator('.caption').innerText(),'Giro libre')
     await p.waitForTimeout(200)
     await capture('giro')
     await p.locator('.load').click()
     assert(await p.locator('.still').isVisible())
    }
    await p.locator('nav a[href="#ropa"]').click()
    await capture('ropa')
    await p.locator('#ropa .cta').press('Enter')
    await p.locator('#preparar').press('Enter')
    assert(await p.locator('#pregunta').evaluate(el=>el===document.activeElement))
    await p.selectOption('select',{index:1})
    await p.locator('#preparar').press('Enter')
    assert.match(await p.locator('output').innerText(),/No se envi/)
    await capture('consulta')
    console.log(row);log.push(row)
   }
   await p.close()
  }
  for(const javaScriptEnabled of [false,true]){
   const p=await b.newPage({javaScriptEnabled,viewport:{width:390,height:844}})
   await p.route('**/par.gz',r=>r.abort())
   for(let i=1;i<=3;i++){
    await p.goto(base+'ruta'+i+'.html')
    if(javaScriptEnabled){
     await p.locator('.load').click()
     await p.waitForSelector('text=Reintentar 3D',{timeout:5000})
     await p.locator('[data-id=suela]').click()
     assert.match(await p.locator('.still').getAttribute('src'),/suela/)
    }else{
     assert.equal(await p.locator('noscript a').count(),6)
     await p.locator('nav a[href="#ropa"]').click()
     assert(p.url().endsWith('#ropa'))
    }
   }
   await p.close()
  }
  assert.deepEqual(errors,[])
  fs.writeFileSync(dir+'pruebas.json',JSON.stringify({chromium:b.version(),log,errors,sinJS:3,falloMalla:3},null,2))
 }finally{await b.close()}
})()

