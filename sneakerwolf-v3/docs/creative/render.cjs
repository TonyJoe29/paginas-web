const {chromium}=require(process.env.PLAYWRIGHT_PATH)
const {pathToFileURL}=require('node:url')
;(async()=>{
 const b=await chromium.launch()
 try{
 const p=await b.newPage({viewport:{width:1020,height:574}})
 await p.goto(pathToFileURL('docs/creative/marca.html').href)
 await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())))
 for(const t of ['a','b','c'])await p.locator('.'+t).screenshot({path:'originales/'+t+'.png'})
 await p.addStyleTag({content:'body{zoom:.51}section{margin-left:0}'})
 await p.setViewportSize({width:521,height:901})
 await p.screenshot({path:'originales/resumen.jpg',quality:92})
 }finally{await b.close()}
})()
