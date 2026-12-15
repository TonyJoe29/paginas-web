const {chromium}=require(process.env.PLAYWRIGHT_PATH)
const {pathToFileURL}=require('node:url'),assert=require('node:assert/strict')
const fs=require('node:fs'), dir='docs/creative/pruebas/'
const before=process.argv.includes('--antes')
const results=[]
async function test(browser,r,width){
 const mobile=width<600
 const p=await browser.newPage({viewport:{width,height:mobile?844:900},reducedMotion:mobile?'reduce':'no-preference',hasTouch:mobile})
 p.setDefaultTimeout(4500)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const url=pathToFileURL('prototipos/'+r+'.html').href
 const click=async s=>mobile?p.tap(s):p.click(s)
 const check=async name=>{
 await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())))
 if(width===1440||width===390)await p.screenshot({path:dir+(before?'antes-':'')+r+width+'-'+name+'.jpg',quality:84,fullPage:true})
 for(const scale of [100,200]){
 await p.evaluate(n=>document.documentElement.style.fontSize=n+'%',scale)
 if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))errors.push(name+' desborde '+scale)
 }
 await p.evaluate(()=>document.documentElement.style.fontSize='')
 }
 try{
 await p.goto(url);await check('inicio')
 if(r==='a'&&!before){
 await click('[data-size="26"]');await click('[data-add]');await p.selectOption('[data-change]','28')
 await p.waitForSelector('[data-change="0-28"]');await click('[data-remove]');await p.waitForSelector('text=Tu bolsa está vacía')
 }
 if(r==='c'){
 await p.selectOption('[data-side="1"]','2');assert.equal(await p.inputValue('[data-side="0"]'),'0')
 }
 await click('nav a');await p.waitForSelector('input');await check('catalogo')
 await p.fill('input','zzzz');await p.waitForSelector('#results p')
 await p.fill('input','Samba');await click('.cards a');await p.waitForSelector('[data-add]');await check('ficha')
 if(!before){
 await p.hover('[data-zoom]')
 assert.equal(await p.locator('[data-zoom]').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(230, 227, 219)')
 }
 await p.goBack();await p.waitForSelector('input');assert.equal(await p.inputValue('input'),'Samba')
 await p.goForward();await click('[data-photo="a12.jpg"]');await click('[data-zoom]');await p.keyboard.press('Escape')
 await click('[data-add]');assert.match(await p.innerText('[role=status]'),/Elige/)
 await p.focus('[data-size="24"]');await p.keyboard.press('Enter');await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement.dataset.size),'26')
 await click('[data-add]');await p.waitForSelector('[data-inc]');await p.reload()
 await click('[data-inc]');await check('bolsa');assert(await p.isDisabled('[data-inc]'));assert.match(await p.innerText('aside'),/4,780/)
 await click('[data-dec]');await click('aside a');await click('[data-confirm]');await p.waitForSelector('text=Simulación completa')
 await click('.cta');await p.waitForSelector('.cards img')
 if(mobile)assert.equal(await p.evaluate(()=>getComputedStyle(document.querySelector('.cards img')).transitionDuration),'0s')
 if(width===320||width===768){
 await p.goto(url+'#inicio');await p.waitForSelector('h1')
 await p.evaluate(()=>document.documentElement.style.fontSize='200%')
 await p.focus('nav a');await p.keyboard.press('Tab')
 await p.screenshot({path:dir+r+width+'-texto.jpg',fullPage:true})
 }
 }catch(e){errors.push(e.message)}
 await p.close()
 results.push([r,width,errors.length?errors:'OK'])
}
;(async()=>{
 const b=await chromium.launch()
 try{
 for(const w of before?[390,1440]:[390,1440,320,768])await Promise.all([...('abc')].map(r=>test(b,r,w)))
 console.log(b.version(),JSON.stringify(results))
 fs.writeFileSync(dir+(before?'antes':'despues')+'.json',JSON.stringify({chromium:b.version(),results},null,2))
 if(results.some(x=>x[2]!=='OK'))process.exitCode=1
 }finally{await b.close()}
})()
