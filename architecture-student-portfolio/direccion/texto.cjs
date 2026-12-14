const {chromium}=require(process.env.PLAYWRIGHT_PATH)
const {pathToFileURL}=require('url')
;(async()=>{const b=await chromium.launch();try{
 const page=await b.newPage()
 for(const w of [320,390,768,1440]){
 await page.setViewportSize({width:w,height:900})
 await page.goto(pathToFileURL(require('path').resolve('02.html')).href)
 console.log(w,await page.evaluate(()=>{
 document.documentElement.style.fontSize="200%"
 return ['header','.frame article','.frame small','.frame .action'].map(x=>{const {top,bottom}=document.querySelector('#inicio '+x).getBoundingClientRect();return [x,Math.round(top),Math.round(bottom)]})
 }))
 }
}finally{await b.close()}})()
