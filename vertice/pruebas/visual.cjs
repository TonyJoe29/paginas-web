const {chromium}=require(process.env.PLAYWRIGHT_PATH || process.env.LOCALAPPDATA+'/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright')
const sharp=require('sharp')
const {writeFileSync}=require('node:fs')
const {pathToFileURL}=require('node:url')
async function test(){
 const browser=await chromium.launch()
 try{
 const page=await browser.newPage({reducedMotion:'reduce'})
 const results=[]
 for(const [width,height] of [[1440,900],[390,844]]){
  await page.setViewportSize({width,height})
  await page.goto(pathToFileURL('Presentacion.html').href)
  const ok=await page.evaluate(()=>[...document.images].every(i=>i.naturalWidth>0)&&document.body.scrollWidth<=innerWidth)
  if(!ok) throw Error('Revisar presentación')
  await page.screenshot({fullPage:true,path:'pruebas/evidencia/presentacion-'+width+'.jpg'})
  await page.goto('http://127.0.0.1:4173/')
  await page.locator('.captionHero .label').evaluate(el=>el.style.visibility='hidden')
  const rect=await page.locator('.captionHero .label').boundingBox()
  const pixels=await sharp(await page.screenshot({clip:{...rect,width:170}})).removeAlpha().raw().toBuffer()
  const ratios=[]
  for(let i=0;i<pixels.length;i+=3){
   const [r,g,b]=Array.from(pixels.slice(i,i+3),c=>c/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4)
   ratios.push(1.05/(.05+.2126*r+.7152*g+.0722*b))
  }
  ratios.sort((a,b)=>a-b)
  results.push({width,presentacion:ok,contrasteFondoRotuloP10:ratios[Math.floor(ratios.length*.1)]})
 }
 console.log(results)
 writeFileSync('pruebas/evidencia/visual.json',JSON.stringify(results,null,2))
 }finally{await browser.close()}
}
test()
