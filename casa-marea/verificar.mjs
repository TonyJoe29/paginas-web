import {createRequire} from 'node:module'
import {createHash} from 'node:crypto'
import {createServer} from 'node:http'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {extname} from 'node:path'
import assert from 'node:assert/strict'
import {revisarArchivo,revisarHTML} from '../web/controles.mjs'
import {recorrido} from './recorrido.mjs'

const require=createRequire(import.meta.url)
const pw=process.env.PLAYWRIGHT_PATH || 'playwright'
const {chromium}=require(pw)
const sha=b=>createHash('sha256').update(b).digest('hex')
const files=new Map()
const report={utc:new Date(),node:process.version,playwright:require(pw+'/package.json').version,hashes:{},views:[]}
const stock=JSON.parse(readFileSync('inventario.json')).a
for(const {file,sha256} of stock){
  const b=readFileSync(file)
  assert.equal(sha(b),sha256)
  files.set('/'+file,b)
}
const codes=['luna','sol']
for(const code of codes){
  for(const name of ['index.html','style.css','app.js']){
    const path=code+'/'+name
    const data=readFileSync(path)
    revisarArchivo(path,data.toString())
    if(name==='index.html') revisarHTML(data.toString())
    files.set('/'+path,data)
    report.hashes[path]=sha(data.toString().replaceAll('\r\n','\n'))
  }
}
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg'}
const server=createServer((req,res)=>{
  if(req.method!=='GET'||!files.has(req.url))return res.writeHead(404).end()
  res.writeHead(200,{'Content-Type':mime[extname(req.url)]}).end(files.get(req.url))
})
await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
const origin='http://127.0.0.1:'+server.address().port
const browser=await chromium.launch()
report.chromium=browser.version()
mkdirSync('evidencia',{recursive:true})
try{
  for(const code of codes)for(const [width,height,js,reduce] of [
    [320,680,true,true],[390,844,true,false],[768,1024,true,true],[1440,900,true,false],[390,844,false,true]
  ]){
    const page=await browser.newPage({viewport:{width,height},javaScriptEnabled:js,serviceWorkers:'block',reducedMotion:reduce?'reduce':'no-preference'})
    page.setDefaultTimeout(3500)
    const issues=[],loaded=new Set()
    page.on('pageerror',e=>issues.push(e.message))
    page.on('console',m=>{if(m.type()==='error')issues.push(m.text())})
    await page.route('**/*',route=>{
      const r=route.request(),u=new URL(r.url())
      if(u.origin!==origin||r.method()!=='GET'||!files.has(u.pathname)){
        issues.push(u.href)
        return route.abort()
      }
      loaded.add(u.pathname)
      return route.continue()
    })
    await page.addInitScript(()=>{
      window.metrics={cls:0,lcp:0}
      new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)metrics.cls+=e.value}).observe({type:'layout-shift',buffered:true})
      new PerformanceObserver(l=>metrics.lcp=l.getEntries().at(-1).startTime).observe({type:'largest-contentful-paint',buffered:true})
    })
    await page.goto(origin+'/'+code+'/index.html')
    if(js)await page.waitForFunction(()=>window.metrics.lcp>0)
    await page.waitForTimeout(450)
    const view={code,width,height,js,reduce,issues,bytes:[...loaded].reduce((s,p)=>s+files.get(p).length,0),...await page.evaluate(()=>window.metrics)}
    console.log(view)
    assert(view.bytes<=2000000)
    if(js)assert(view.lcp>0&&view.lcp<=2500&&view.cls<=.1)
    else assert.match(await page.locator('body').innerText(),/JavaScript/i)
    const layout=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow')
    await layout()
    assert(await page.evaluate(()=>[...document.links].every(a=>a.hash&&document.getElementById(decodeURIComponent(a.hash.slice(1))))))
    const body=await page.locator('body').innerText()
    for(const term of [/patio/i,/terraza/i,/demo|fictici/i])assert.match(body,term)
    const prefix='evidencia/'+code+'-'+width+(js?'':'-sin-js')
    const shot=async(suffix,fullPage=true)=>page.screenshot({path:prefix+suffix+'.jpg',quality:84,fullPage})
    await shot('-inicio',false)
    for(let y=0;y<await page.evaluate(()=>document.body.scrollHeight);y+=height)await page.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),y)
    await page.evaluate(()=>Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()})))
    await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}))
    await shot('-pagina')
    if(js){
      const top=await page.locator('header').boundingBox()
      await page.keyboard.press('Tab')
      assert.deepEqual(await page.locator('header').boundingBox(),top)
      view.focus=await page.evaluate(()=>document.activeElement.outerHTML.slice(0,140))
      assert(await page.evaluate(()=>document.activeElement.matches(':focus-visible')))
      await page.evaluate(()=>{
        window.samples=[]
        const start=performance.now()
        function sample(t){
          const active=document.getAnimations()
          if(active.length) samples.push([Math.round(t-start),...active.map(a=>Math.round(a.currentTime))])
          if(t-start<4500)requestAnimationFrame(sample)
        }
        requestAnimationFrame(sample)
      })
      if(reduce)await page.evaluate(()=>{
        window.motion=[]
        for(const type of ['animationstart','transitionrun'])document.addEventListener(type,e=>motion.push(e.type))
      })
      const primary=page.locator(code==='sol'?'header .action':'[data-room="Terraza"]')
      await primary.hover()
      await page.waitForTimeout(75)
      await page.mouse.move(1,1)
      await page.waitForTimeout(250)
      view.task=await recorrido(page,code,width,shot,layout)
      view.motion=await page.evaluate(()=>samples)
      if(reduce)assert.deepEqual(await page.evaluate(()=>window.motion),[])
      assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length+document.cookie.length),0)
      await layout()
    }
    assert.deepEqual(issues,[])
    view.files=[...loaded]
    report.views.push(view)
    await page.close()
  }
  writeFileSync('evidencia/control.json',JSON.stringify(report,null,2)+'\n')
}finally{await browser.close();server.close()}
