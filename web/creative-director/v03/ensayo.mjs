import {createRequire} from 'node:module'
import {mkdirSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {join} from 'node:path'
import {performance} from 'node:perf_hooks'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright')
const [phase,dir]=process.argv.slice(2)
assert(['base','reserva'].includes(phase)&&dir,'Indica fase y directorio nuevo')
const cases=phase==='base'?[
 ['Pliego','Encuadernación',['Cosido','Hojas plegadas','Dobla cada hoja por el centro.'],['Espiral','Hojas sueltas','Ordena las hojas sin doblarlas.'],[31,64]],
 ['Tinta','Estación de tintas',['Sello','Bloque seco','Seca el bloque antes de entintar.'],['Pincel','Punta limpia','Limpia la punta antes de empezar.'],[82,27]]
]:[['Órbita','Club de observación',['Mapa estelar','Luz tenue','Prepara una lámpara de luz tenue.'],['Bitácora de campo','Lápiz y papel','Lleva un lápiz y papel para tus notas.'],[49,76]]]
function render([brand,kind,...rows],contextual){
 return `<!doctype html><html lang="es"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${brand} · ${kind}</title><style>
*{box-sizing:border-box}body{margin:0 auto;width:min(90%,1060px);background:#f8f1df;color:#202c36;font:17px/1.5 Arial}
header{display:flex;justify-content:space-between;border-bottom:2px solid;padding:25px 0;gap:12px;font:bold 13px monospace;letter-spacing:.08em;text-transform:uppercase}
h1,h2,p{margin:0}h1{font:clamp(56px,9vw,136px)/1.15 Georgia;letter-spacing:-.05em;margin:3vw 0 2vw}
main{display:grid;grid-template-columns:1fr 1fr;gap:5vw;margin:40px 0}
svg{width:100%;display:block;background:#eae1c9;color:#903925}
h2{font:clamp(30px,4vw,58px)/1.2 Georgia;margin:20px 0 6px}
details{border-block:1px solid;margin-top:20px}summary{cursor:pointer;font-weight:bold;padding:14px 0}
summary:focus-visible{outline:3px solid #903925;outline-offset:3px}
details p{padding-bottom:15px}
@media(max-width:650px){main{grid-template-columns:1fr;gap:42px}header{font-size:11px}h1{margin-top:24px}}
</style><header>${kind}<span>Demo ficticia</span></header><h1>${brand}</h1>
<p>Elige una opción para saber qué preparar.</p><main>${rows.slice(0,2).map(([name,hint,answer],i)=>`<article>
<svg viewBox="0 0 400 152" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
${Array.from({length:12},(_,j)=>i?`<ellipse cx="${125+14*j}" cy="76" rx="45" ry="58"/>`:`<path d="M${60+j*4} 108 L200 ${14+j*6} L${340-j*4} 108"/>`).join('')}</svg>
<h2>${name}</h2><p>${hint}</p><details><summary>Ver preparación${contextual?' · '+name:''}</summary><p>${answer}</p></details>
</article>`).join('')}</main></html>`
}
mkdirSync(dir)
const browser=await chromium.launch()
const out=[]
try{
 for(const row of cases)for(const [k,id] of row[4].entries()){
  const begin=performance.now()
  const html=render(row,k===1)
  const entry={id,browser:browser.version(),bytes:Buffer.byteLength(html),input:Buffer.byteLength(JSON.stringify(row.slice(0,4))),sha:createHash('sha256').update(html).digest('hex'),views:[]}
  assert(entry.bytes<8000)
  writeFileSync(join(dir,id+'.html'),html)
  for(const width of [320,390,768,1440]){
   const context=await browser.newContext({viewport:{width,height:900},reducedMotion:width<400?'reduce':'no-preference',serviceWorkers:'block'})
   const page=await context.newPage()
   const errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   await context.route('**/*',route=>{
    if(route.request().url()==='http://127.0.0.1/'&&route.request().method()==='GET')return route.fulfill({contentType:'text/html; charset=utf-8',body:html})
    errors.push(route.request().url())
    return route.abort()
   })
   await page.addInitScript(()=>{
    window.cls=0
    new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.cls+=e.value}).observe({type:'layout-shift',buffered:true})
    new PerformanceObserver(l=>{window.lcp=l.getEntries().at(-1).startTime}).observe({type:'largest-contentful-paint',buffered:true})
   })
   await page.goto('http://127.0.0.1/')
   await page.waitForTimeout(430)
   const metrics=await page.evaluate(()=>({
    width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,lcp:window.lcp,cls:window.cls,
    heights:[...document.querySelectorAll('summary')].map(x=>x.offsetHeight),
    names:[...document.querySelectorAll('summary')].map(x=>x.innerText),
    reduce:matchMedia('(prefers-reduced-motion:reduce)').matches
   }))
   metrics.unique=metrics.names.filter(n=>metrics.names.filter(v=>n===v).length===1).length
   if(width===390||width===1440)await page.screenshot({path:join(dir,id+'-'+width+'.jpg'),quality:85,fullPage:true})
   for(let i=0;i<2;i++){
    await page.keyboard.press('Tab')
    const c=page.locator('summary').nth(i)
    assert(await c.evaluate(x=>x.matches(':focus-visible')&&getComputedStyle(x).outlineStyle==='solid'))
    await page.keyboard.press('Enter')
    const p=page.locator('details p').nth(i)
    assert(await p.isVisible()&&await p.innerText()===row[i+2][2])
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&!document.getAnimations().length))
    await page.keyboard.press('Space')
    assert(!await p.isVisible())
   }
   if(errors.length||!metrics.lcp||metrics.cls>.1||metrics.overflow>0)console.log(errors,metrics)
   assert(!errors.length&&metrics.overflow<=0&&metrics.cls<=.1&&metrics.lcp>0&&metrics.lcp<=2500)
   entry.views.push(metrics)
   await context.close()
  }
  entry.ms=Math.round(performance.now()-begin)
  assert(entry.ms<30000)
  out.push(entry)
  console.log(id,entry.ms,entry.bytes,entry.views.map(v=>v.lcp),entry.views[0].heights)
 }
 writeFileSync(join(dir,'medidas.json'),JSON.stringify(out,null,2)+'\n')
}finally{await browser.close()}
