const {chromium}=require(process.env.PLAYWRIGHT_PATH || process.env.LOCALAPPDATA+'/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright')
async function run(){
 const browser=await chromium.launch()
 const data=[]
 try{
  for(let i=0;i<5;i++){
   const page=await browser.newPage({viewport:{width:1440,height:900}})
   await page.addInitScript(()=>{
    new PerformanceObserver(list=>{
     const last=list.getEntries().at(-1)
     window.lastPaint={ms:Math.round(last.startTime),element:last.element?.tagName}
    }).observe({type:'largest-contentful-paint',buffered:true})
   })
   await page.goto('http://127.0.0.1:4173/')
   await page.waitForTimeout(2700)
   data.push(await page.evaluate(()=>window.lastPaint))
   await page.close()
  }
  console.log(data)
  require('node:fs').writeFileSync('pruebas/evidencia/carga.json',JSON.stringify(data,null,2))
 } finally {await browser.close()}
}
run()
