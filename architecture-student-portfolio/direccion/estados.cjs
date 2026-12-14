const {chromium}=require(process.env.PLAYWRIGHT_PATH)
const fs=require('fs'),assert=require('node:assert'),{pathToFileURL}=require('node:url')
;(async()=>{
const browser=await chromium.launch()
try{
const p=await browser.newPage()
const root=id=>pathToFileURL(require('path').resolve(id+'.html')).href
const report=[]
const capture=name=>p.screenshot({path:'pruebas/'+name+'.jpg',quality:90,fullPage:true})
for(const id of ['01','02','03']){
 await p.setViewportSize({width:768,height:1024})
 await p.goto(root(id))
 await p.keyboard.press('Tab')
 assert(await p.locator(':focus-visible').count())
 await capture(id+'-768-foco')
 const dims=await p.evaluate(()=>[...document.images].filter(x=>!x.naturalWidth).map(x=>x.src))
 assert.equal(dims.length,0)
 await p.setViewportSize({width:390,height:844})
 await p.goto(root(id)+'#inicio')
 const count=await p.evaluate(()=>document.querySelectorAll('section').length)
 for(const mode of ['reduce','no-preference']){
 await p.emulateMedia({reducedMotion:mode})
 if(id==='03'){
 await p.locator('label:has(#unir)').click()
 await p.waitForTimeout(590)
 const style=await p.locator('#inicio .l1').evaluate(x=>[getComputedStyle(x).transitionDuration,getComputedStyle(x).transform])
 assert.equal(style[1],'none')
 assert.equal(style[0],mode==='reduce'?'0s':'0.48s')
 await capture('03-390-unido')
 await p.locator('#inicio label').last().click()
 await p.waitForTimeout(120)
 await p.locator('#inicio label').first().click()
 await p.waitForTimeout(550)
 assert.equal(await p.locator('#inicio .l0').evaluate(x=>getComputedStyle(x).transform),'none')
 report.push([mode,style,'interrupción correcta'])
 }
 }
 if(id==='03'){
 for(let n=0;n<4;n++){
 await p.locator('section:visible a[href="#nivel'+n+'"]').first().click()
 await capture('03-390-n'+n)
 await p.locator('#nivel'+n+' .action').click()
 const zoom=p.locator('#planta'+n+' .zoom')
 await zoom.locator('summary').click()
 assert(await zoom.locator('div').evaluate(x=>x.scrollWidth>x.clientWidth))
 await zoom.locator('summary').click()
 await p.locator('#planta'+n+' .action').click()
 }
 }
 await p.goto(root(id))
 await p.evaluate(()=>document.querySelectorAll('img').forEach(x=>x.src='data:,'))
 await p.locator('section:visible header a[href="#perfil"]').click()
 await p.locator('#perfil .action').click()
 assert(p.url().endsWith('#inicio'))
 report.push([id,count,'sin imágenes se recupera inicio'])
}
console.log(report)
fs.writeFileSync('pruebas/estados.json',JSON.stringify(report,null,2))
}finally{await browser.close()}
})()
