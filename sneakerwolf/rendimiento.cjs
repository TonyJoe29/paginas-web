const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
const fs=require('node:fs')
const url='http://127.0.0.1:8160/'
;(async()=>{
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']})
 const samples=[],summary=[]
 try{
  for(const width of [390,1440]){
   for(let i=0;i<5;i++){
    const p=await b.newPage({viewport:{width,height:width===390?844:900}})
    await p.addInitScript(()=>{
      window.lcp=0
      new PerformanceObserver(list=>{window.lcp=list.getEntries().at(-1).startTime}).observe({type:'largest-contentful-paint',buffered:true})
    })
    for(const cache of ['frío','caliente']){
      await p.goto(url,{waitUntil:'networkidle'})
      const result=await p.evaluate(()=>({lcp,bytes:performance.getEntriesByType('resource').reduce((a,e)=>a+e.transferSize,0)}))
      const t=Date.now()
      await p.locator('.load').click()
      await p.waitForSelector('.live canvas')
      const ms=Date.now()-t
      const fps=await p.evaluate(async()=>{
        const next=()=>new Promise(r=>requestAnimationFrame(r))
        const gl=canvas.getContext('webgl2')
        const pixel=new Uint8Array(4)
        await next()
        const start=performance.now()
        for(let j=0;j<8;j++){
          await next()
          paint(2.35+(j<4?j:8-j)*.12,.3,1,true)
          gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
        }
        return 8000/(performance.now()-start)
      })
      samples.push({width,cache,...result,ms,fps})
      fs.writeFileSync('docs/rendimiento.json',JSON.stringify({samples,summary},null,2))
    }
    await p.context().close()
   }
   for(const cache of ['frío','caliente']){
    const rows=samples.filter(r=>r.width===width&&r.cache===cache)
    const stats={width,cache}
    for(const key of ['lcp','ms','fps','bytes']){
      const sorted=rows.map(x=>x[key]).sort((a,b)=>a-b)
      stats[key]=[sorted[2],sorted[3]]
    }
    summary.push(stats)
    console.log(stats)
   }
  }
  fs.writeFileSync('docs/rendimiento.json',JSON.stringify({samples,summary},null,2))
 }finally{await b.close()}
})()

