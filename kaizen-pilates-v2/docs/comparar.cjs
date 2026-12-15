// Desde la raíz del catálogo. Solo archivos locales de las dos demos.
const fs=require('node:fs'),http=require('node:http'),assert=require('node:assert/strict')
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
const files=new Map(),rows=[]
for(const v of [1,2]){
 const root=v===1?'kaizen-pilates':'kaizen-pilates-v2'
 const items=v===1?['movimiento.jpg']:['sitio.js',...['equipo','sala','recepcion','pasillo'].map(n=>'fotos/'+n+'.jpg')]
 for(const f of ['index.html','estilo.css',...items]) files.set('/'+v+'/'+f,fs.readFileSync(root+'/'+f))
}
const server=http.createServer((req,res)=>{
 const f=req.url
 if(!files.has(f))return res.writeHead(404).end()
 res.writeHead(200,{'Content-Type':{jpg:'image/jpeg',html:'text/html',css:'text/css',js:'text/javascript'}[f.split('.').pop()],'Cache-Control':'max-age=3600'})
 res.end(files.get(f))
})
server.listen(0,'127.0.0.1',async()=>{
 const browser=await chromium.launch()
 try{
 for(const width of [390,1440])for(let i=0;i<5;i++)for(const v of i%2?[2,1]:[1,2]){
 const ctx=await browser.newContext({viewport:{width,height:width===390?844:900}})
 for(const cache of ['fria','caliente']){
 const p=await ctx.newPage()
 await p.addInitScript(()=>{
 window.m={lcp:0,cls:0}
 new PerformanceObserver(l=>window.m.lcp=l.getEntries().at(-1).startTime).observe({type:'largest-contentful-paint',buffered:true})
 new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput)window.m.cls+=e.value})).observe({type:'layout-shift',buffered:true})
 })
 await p.goto('http://127.0.0.1:'+server.address().port+'/'+v+'/index.html')
 await p.waitForFunction(()=>window.m.lcp>0)
 await p.waitForTimeout(500)
 const stats=await p.evaluate(()=>({...window.m,bytes:performance.getEntriesByType('resource').concat(performance.getEntriesByType('navigation')).reduce((s,r)=>s+r.transferSize,0)}))
 assert(stats.lcp>0)
 rows.push({width,v,cache,...stats})
 await p.close()
 }
 await ctx.close()
 }
 for(const width of [390,1440])for(const v of [1,2])for(const c of ['fria','caliente']){
 const sample=rows.filter(r=>r.width===width&&r.v===v&&r.cache===c).sort((a,b)=>a.lcp-b.lcp)
 console.log(width,v,c,sample[2].lcp,sample[3].lcp,Math.max(...sample.map(r=>r.cls)),sample.map(r=>r.bytes).sort((a,b)=>a-b)[2])
 }
 fs.writeFileSync(__dirname+'/comparativa.json',JSON.stringify({chromium:browser.version(),rows},null,2))
 }finally{await browser.close();server.close()}
})
