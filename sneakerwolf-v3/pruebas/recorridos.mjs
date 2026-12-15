import assert from 'node:assert/strict'
import {baseURL,browser,chromium,dir,guardar,pagina} from './comun.mjs'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const checks=[]
try{
 for(const w of [390,1440]){
  const p=await pagina(w,true,w===390?'reduce':'no-preference')
  p.setDefaultTimeout(4500)
  const go=async s=>{const l=p.locator(s).first();if(w===390)await l.tap();else await l.press('Enter')}
  const act=a=>go('[data-accion='+a+']')
  const foto=async n=>{
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),n)
   await p.screenshot({path:dir+'/'+n+w+'.jpg',fullPage:true})
  }
  await p.goto(baseURL)
  await p.waitForSelector('h1')
  await p.keyboard.press('Tab')
  assert(await p.evaluate(()=>document.activeElement.id==='salto'))
  await go('[href="#buscar"]')
  await p.fill('input','ausente')
  await go('#resultados button')
  await p.fill('input','jordan')
  await p.selectOption('#categoria','Tenis')
  await p.selectOption('#medida','25')
  await go('.extras summary')
  await p.selectOption('#marca','Jordan')
  await p.selectOption('#color','Negro, blanco y dorado')
  await p.selectOption('#orden','menor')
  assert.equal(await p.locator('article').count(),1)
  await go('#resultados a')
  await act('ampliar')
  await p.keyboard.press('Escape')
  await p.locator('[data-t="26"]').press('Enter')
  assert.match(await p.innerText('.stock'),/agotada/)
  await go('[data-t="25"]')
  await act('rapido')
  await p.keyboard.press('Escape')
  await act('agregar')
  await p.waitForSelector('[data-sku=j25]')
  await act('mas')
  await p.waitForSelector('[data-accion=mas]:disabled')
  assert(await p.evaluate(()=>tienda.cambiar('j25',1,estado.revision).then(()=>false,()=>true)))
  await act('menos')
  await p.waitForSelector('[data-accion=mas]:enabled')
  await go('.seguir')
  await go('[data-id=y]')
  await go('dialog [data-t="25"]')
  await go('dialog [data-accion=agregar]')
  await go('dialog a[href="#bolsa"]')
  await p.waitForSelector('[data-sku=y25]')
  await p.reload()
  await p.waitForSelector('[data-sku=y25]')
  await p.selectOption('#metodo','expres')
  assert.match(await p.innerText('.total'),/6,429/)
  await p.selectOption('#metodo',w===390?'local':'normal')
  assert.match(await p.innerText('.total'),/6,180/)
  await foto('bolsa')
  const otra=await p.context().newPage()
  await otra.goto(baseURL+'#bolsa')
  await otra.waitForSelector('[data-sku=j25]')
  await go('aside a')
  await p.selectOption('#pago','Transferencia')
  await foto('revision')
  await act('confirmar')
  await p.waitForSelector('[data-accion=paso]')
  await otra.click('[data-accion=mas]')
  await otra.waitForSelector('text=Tu bolsa está vacía')
  await otra.close()
  assert.deepEqual(await p.evaluate(async()=>{
   const {estado:s}=await tienda.confirmar(...revision,'Transferencia')
   return [s.pedidos.length,s.stock.j25,s.stock.y25,Object.keys(s.bolsa).length]
  }),[1,1,1,0])
  for(let i=1;i<=3;i++){await act('paso');await p.waitForFunction(i=>estado.pedidos[0].paso===i,i)}
  await p.reload()
  assert.equal(await p.textContent('main h2'),w===390?'Recogido':'Entregado')
  await foto('pedido')
  await go('header .firma')
  await go('.directa[data-id=j]')
  await go('dialog [data-t="25"]')
  await go('dialog [data-accion=agregar]')
  await go('dialog a[href="#bolsa"]')
  await act('quitar')
  await p.waitForSelector('text=Tu bolsa está vacía')
  await go('header a[href="#catalogo"]')
  await p.waitForSelector('.catalogo')
  assert.equal(await p.locator('article').count(),35)
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await p.screenshot({path:dir+'/catalogo'+w+'.jpg'})
  await p.selectOption('#categoria','Accesorios')
  await go('#resultados a')
  await p.waitForSelector('.detalle')
  assert.equal(await p.locator('.datos [data-accion=agregar]').count(),0)
  await go('header a[href="#catalogo"]')
  await p.selectOption('#categoria','Playeras')
  await p.selectOption('#medida','M')
  await go('a[href="#pieza-a"]')
  await go('[data-n="1"]')
  await act('ampliar')
  assert.match(await p.getAttribute('.zoom img','src'),/a1.jpg/)
  await p.keyboard.press('Escape')
  await go('[data-t=M]')
  await act('agregar')
  await p.waitForSelector('[data-sku=aM]')
  assert(!(await p.innerText('.lineaBolsa')).includes('M cm'))
  await go('.seguir')
  await go('[data-id=s]')
  await go('dialog [data-t="25"]')
  await go('dialog [data-accion=agregar]')
  await go('dialog a[href="#bolsa"]')
  await p.waitForSelector('[data-sku=s25]')
  assert.match(await p.innerText('.total'),/7,080/)
  await foto('mixta')
  await go('aside a')
  await act('confirmar')
  await p.waitForSelector('[data-accion=paso]')
  assert.equal(await p.evaluate(()=>estado.stock.aM),1)
  assert.equal(await p.evaluate(()=>estado.stock.s25),1)
  checks.push('compra mixta y galería '+w,'archivo sin compra '+w)
  if(w===1440){
   const fotos=await p.evaluate(async()=>{
    let n=0
    for(const r of pares){
     for(let i=0;i<r.vistas;i++){
      const foto=new Image()
      foto.src='medios/'+r.id+(i||(['j','v','y'].includes(r.id)?'hd':''))+'.jpg'
      await foto.decode()
      n++
     }
    }
    return n
   })
   assert.equal(fotos,59)
   checks.push('59 imágenes de ficha decodificadas')
  }
  await p.route('**/jhd.jpg',r=>r.abort())
  await p.goto(baseURL+'#pieza-j')
  await p.waitForSelector('.ausente')
  checks.push('compra '+w,'variantes '+w,'stock '+w,'duplicado '+w,'entrega '+w,'seguimiento '+w,'respaldo '+w,w===390?'táctil':'teclado')
  await p.context().close()
 }
 const perfil=mkdtempSync(join(tmpdir(),'sw3-'))
 for(const inicial of [true,false]){
  const ctx=await chromium.launchPersistentContext(perfil)
  try{
   const p=ctx.pages()[0]
   if(!inicial)await p.route('**/catalogo.js',async r=>{
    const res=await r.fetch()
    await r.fulfill({response:res,body:(await res.text()).replace('.map(([id',".filter(x=>x[0]!=='j').map(([id")})
   })
   await p.goto(baseURL+'#pedidos')
   await p.waitForSelector('h1')
   if(inicial)await p.evaluate(async()=>{
    await tienda.cambiar('j25',1,0)
    await tienda.confirmar(crypto.randomUUID(),1,399000,'normal','Tarjeta')
    await tienda.cambiar('y25',1,2)
   })
   else{
    await p.click('main a')
    await p.waitForSelector('text=Jordan 1 Black Patent Gold')
    assert.equal(await p.evaluate(()=>estado.bolsa.y25),1)
   }
  }finally{await ctx.close()}
 }
 checks.push('compra','variantes','stock','duplicado','entrega','seguimiento','respaldo','persistencia','historial tras retirar producto')
 guardar('recorridos',{checks})
}finally{await browser.close()}
