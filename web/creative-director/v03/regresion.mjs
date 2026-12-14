import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {join} from 'node:path'
import assert from 'node:assert/strict'
const {chromium,expect}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH?join(process.env.PLAYWRIGHT_PATH,'test'):'playwright/test')
const browser=await chromium.launch()
try{
 for(const group of ['base','reserva']){
  const read=file=>readFileSync(new URL(group+'/'+file,import.meta.url),'utf8').replaceAll('\r\n','\n')
  const entries=JSON.parse(read('medidas.json'))
  assert.deepEqual(entries.map(e=>e.id),group==='base'?[31,64,82,27]:[49,76])
  for(const entry of entries){
   assert.deepEqual(entry.views.map(v=>v.width),[320,390,768,1440])
   const html=read(entry.id+'.html')
   assert.equal(createHash('sha256').update(html).digest('hex'),entry.sha)
   const contextual=[64,27,76].includes(entry.id)
   const page=await browser.newPage({javaScriptEnabled:false,viewport:{width:320,height:800},reducedMotion:'reduce'})
   await page.route('**/*',route=>route.abort())
   await page.setContent(html)
   const options=page.locator('article')
   await expect(options).toHaveCount(2)
   for(const option of await options.all()){
    const button=option.locator('summary')
    const heading=await option.locator('h2').innerText()
    await expect(button).toHaveAccessibleName('Ver preparación'+(contextual?' · '+heading:''))
    await page.keyboard.press('Tab')
    await expect(button).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(option.locator('details p')).toBeVisible()
    await page.keyboard.press('Space')
    await expect(button).toBeFocused()
    await expect(option.locator('details p')).toBeHidden()
   }
   console.log(entry.id,'OK')
   await page.close()
  }
 }
}finally{await browser.close()}
