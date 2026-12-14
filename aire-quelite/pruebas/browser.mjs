import {createRequire} from 'node:module'
import {mkdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const require=createRequire(import.meta.url)
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
const dir='pruebas/evidencia/'
mkdirSync(dir,{recursive:true})
const browser=await chromium.launch()
const baseURL=process.env.WEB_TEST_URL
const report={baseURL,runId:process.env.WEB_RUN_ID,fecha:new Date(),navegador:browser.version(),
  paginas:[],enlaces:[],errores:[],interacciones:[]}
const casos={goteo:'reparación',instalar:'instalación',mantener:'mantenimiento'}
try{
  for(const sitio of ['sal','lima']){
    const ruta='/'+sitio+'.html'
    for(const [width,height,js] of [[390,844,true],[320,720,true],[768,1024,true],[1440,900,true],[390,844,false]]){
      console.log(sitio,width,js)
      const context=await browser.newContext({viewport:{width,height},javaScriptEnabled:js,
        reducedMotion:width<400?'reduce':'no-preference',serviceWorkers:'block'})
      await context.route('**/*',route=>{
        const req=route.request()
        if(req.method()==='GET'&&['html','css','js'].some(ext=>req.url()===baseURL+sitio+'.'+ext))return route.continue()
        report.errores.push('Solicitud denegada')
        return route.abort()
      })
      const page=await context.newPage()
      page.setDefaultTimeout(3000)
      page.on('pageerror',e=>report.errores.push(e.message))
      page.on('console',e=>{if(e.type()==='error')report.errores.push(e.text())})
      await page.addInitScript(()=>{
        window.cls=0
        new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.cls+=e.value})
          .observe({type:'layout-shift',buffered:true})
        new PerformanceObserver(l=>window.lcp=l.getEntries().at(-1).startTime)
          .observe({type:'largest-contentful-paint',buffered:true})
        window.motion={reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,fotogramas:0,activas:[]}
        function sample(){
          motion.fotogramas++
          for(const a of document.getAnimations())motion.activas.push(a.effect.getComputedTiming().endTime)
          requestAnimationFrame(sample)
        }
        requestAnimationFrame(sample)
      })
      await page.goto(baseURL+sitio+'.html')
      await page.waitForTimeout(500)
      const info=await page.evaluate(()=>({
        ancho:document.documentElement.scrollWidth,lcpMs:window.lcp,cls:window.cls,
        enlaces:[...document.links].map(a=>({href:a.hash,ok:!!a.hash&&!!document.getElementById(a.hash.slice(1))&&a.origin===location.origin&&a.pathname===location.pathname}))
      }))
      assert(info.enlaces.length)
      report.paginas.push({ruta,width,js,...info})
      for(const link of info.enlaces)report.enlaces.push({ruta,width,js,...link})
      assert.equal(await page.locator('h1').count(),1)
      const body=await page.innerText('body')
      assert.match(body,/no oficial/i)
      for(const servicio of Object.values(casos))assert(body.toLowerCase().includes(servicio),servicio)
      const foto=estado=>page.screenshot({path:dir+sitio+'-'+width+'-'+estado+'.jpg',quality:86,fullPage:true})
      await foto(js?'inicio':'sinjs')
      if(js){
        const marca=page.locator('#marca')
        const adicionales=sitio==='sal'?{otro:'orientación'}:{}
        for(const [caso,servicio] of Object.entries({...casos,frio:'reparación',...adicionales})){
          const boton=page.locator('[data-caso="'+caso+'"]').first()
          if(caso==='goteo'){
            for(let i=0;i<25&&!await boton.evaluate(el=>el===document.activeElement);i++)await page.keyboard.press('Tab')
            assert(await boton.evaluate(el=>el.matches(':focus-visible')))
            await page.keyboard.press('Enter')
          }else await boton.click()
          assert(await marca.evaluate(el=>el===document.activeElement))
          if(caso==='goteo'){
            await page.locator('#preparar').click()
            assert(await page.locator('#error').isVisible())
            if(width===320)await foto('error')
          }
          const valor=['frio','otro'].includes(caso)?(sitio==='sal'?'otra':'desconocida'):'x'
          await marca.selectOption(valor)
          const marcaTexto=await marca.locator('option:checked').innerText()
          await page.locator('#preparar').click()
          const resumen=page.locator('#resumen')
          await resumen.waitFor({state:'visible'})
          const texto=await resumen.innerText()
          assert(texto.toLowerCase().includes(servicio),texto)
          if(valor==='x')assert(texto.toLowerCase().includes(marcaTexto.toLowerCase()),texto)
          else assert.match(texto,/marca desconocida|no sé la marca/i)
          if(caso==='goteo')assert.match(texto,/gotea por dentro/i)
          if(caso==='frio')assert.match(texto,/no enfría/i)
          assert.match(texto,/nada enviado/i)
          assert.match(texto,/cobertura/i)
          assert(await resumen.evaluate(el=>el===document.activeElement))
          assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
          if(caso==='goteo'&&width!==768)await foto('resumen')
          await page.locator('#editar').click()
          assert.equal(await marca.inputValue(),valor)
          report.interacciones.push({sitio,width,caso,texto})
        }
        if(width<400){
          const resultado=await page.evaluate(()=>window.motion)
          assert(resultado.reduce&&resultado.activas.every(t=>t<=100))
          report.interacciones.push({sitio,width,prueba:'Movimiento reducido',resultado})
        }
        assert(await page.evaluate(()=>!(localStorage.length||sessionStorage.length||document.cookie)))
      }
      await context.close()
    }
  }
}finally{
  await browser.close()
  writeFileSync(dir+'browser.json',JSON.stringify(report,null,2))
}
