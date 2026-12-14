import {chromium,vista,guardar,baseURL,dir} from './comun.mjs'
import {cronicas} from '../contenido.mjs'
import assert from 'node:assert/strict'
const browser=await chromium.launch(),errores=[]
try{
  for(const [width,js] of [[1440,true],[768,true],[390,false],[320,true]]){
    const p=await vista(browser,width,js,errores)
    await p.goto('/')
    const key=k=>p.keyboard.press(k)
    await key('Tab')
    assert.equal(await p.locator('.salto:focus-visible').count(),1)
    await key('Enter')
    assert.equal(await p.locator('#contenido:focus').count(),1)
    await key('Tab')
    assert.equal(await p.locator('.eleccion:focus-visible').count(),1)
    await key('Enter')
    await p.waitForURL('**/costa.html')
    await p.goBack()
    await p.locator('.opciones a').last().click()
    await p.locator('.portada .accion').click()
    await p.waitForURL('**/centro.html#machado')
    await p.locator('#machado .accion').click()
    await p.waitForURL('**/paseos.html#paseo-1')
    for(const c of cronicas){
      const route=c.ruta==='index'?'fiestas':c.ruta
      await p.goto('/'+route+'.html')
      assert.equal(await p.locator('#cronicas [aria-current]').count(),1)
      assert(await p.locator('.notas a').evaluateAll(links=>links.every(a=>a.offsetHeight>=44&&a.offsetWidth>=44)))
      for(const [id] of c.partes){
        const enlace=p.locator('#indice a[href="#'+id+'"]')
        await enlace.focus()
        await key('Enter')
        await p.waitForURL('**#'+id)
        assert.equal(await p.locator('#'+id+':focus').count(),1)
        assert(await p.locator('#'+id+' h2').evaluate(el=>{const r=el.getBoundingClientRect();return r.top>=0&&r.top<innerHeight}))
        await p.locator('#'+id+' .notas a').last().click()
        await p.waitForURL('**#indice')
        assert.equal(await p.locator('#indice:focus').count(),1)
      }
    }
    await p.locator('header a[href="#cronicas"]').click()
    await p.locator('#cronicas a[href="musica.html"]').click()
    await p.locator('aside .accion').click()
    await p.waitForURL('**/paseos.html#paseo-1')
    for(let i=1;i<=5;i++){
      const plan=p.locator('#paseo-'+i)
      await p.locator('#opcion-'+i).click()
      await p.waitForURL('**#paseo-'+i)
      assert.equal(await plan.locator('li').count(),3)
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
      await key('Tab')
      assert.equal(await plan.locator('li a:focus-visible').count(),1)
      await key('Enter')
      await p.waitForURL('**/'+['centro.html#catedral','orilla.html#pesca','orilla.html#acuario','historia.html#puerto','deporte.html#correr'][i-1])
      await p.goBack()
      await p.waitForURL('**#paseo-'+i)
      assert(await plan.isVisible())
      assert(await plan.locator('h2').evaluate(el=>{const r=el.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight}))
      if(width===390&&i===1)await p.screenshot({path:dir+'/paseo-abierto.png'})
      await plan.locator('a[href="#indice"]').click()
      assert.equal(await p.locator('#indice:focus').count(),1)
      assert(await p.locator('#opcion-'+i).isVisible())
    }
    await p.locator('#opcion-1').click()
    await p.locator('#paseo-1 li a').first().click()
    await p.waitForURL('**/centro.html#catedral')
    await p.locator('#fachadas .notas a').first().click()
    await p.waitForURL('**/fuentes.html#f2')
    assert.equal(await p.locator('#f2:target').count(),1)
    assert.equal(await p.locator('#fotos').count(),1)
    assert.equal(await p.locator('#f27 a').getAttribute('href'),'https://carnavalmazatlan.com/')
    await p.goBack()
    await p.waitForURL('**/centro.html#catedral')
    assert(await p.locator('#fachadas').evaluate(e=>e.getBoundingClientRect().bottom>0&&e.getBoundingClientRect().top<innerHeight))
    await p.context().close()
  }
  for(const [path,method] of [['docs/','GET'],['web.json','GET'],['','POST'],['arte/','GET']]){
    assert.equal((await fetch(baseURL+path,{method})).status,404)
  }
  assert.equal((await fetch(baseURL+'paseos.html?tema=musica')).status,200)
  assert.equal((await fetch(baseURL+'docs/?tema=musica')).status,404)
  assert.deepEqual(errores,[])
  guardar('recorridos',{checks:['índice y retorno','paseos y capítulos','fuentes','colección','acceso restringido']})
}finally{await browser.close()}
