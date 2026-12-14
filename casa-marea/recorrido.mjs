import assert from 'node:assert/strict'

export async function recorrido(page,code,width,shot,layout){
  const sol=code==='sol'
  const submit=sol?'#simular':'#preparar'
  const edit=sol?'#modificar':'#editar'
  const out={tabs:0,estados:[]}
  const tabTo=async selector=>{
    for(let i=0;i<30;i++){
      if(await page.evaluate(s=>document.activeElement.matches(s),selector))return
      await page.keyboard.press('Tab')
      out.tabs++
    }
    throw new Error('Foco inaccesible '+selector)
  }
  const enter=async selector=>{
    await tabTo(selector)
    await page.keyboard.press('Enter')
    await page.waitForTimeout(280)
    await layout()
  }
  const field=id=>page.locator('#'+id)
  const choose=async room=>{
    if(sol)await enter('#ver-'+room.toLowerCase())
    if(width===390||width===1440)await shot('-'+room.toLowerCase())
    await enter('[data-room="'+room+'"]')
    if(sol)assert.equal(await field('cuarto').inputValue(),room)
    else assert((await field('cuarto').innerText()).includes(room))
  }
  if(sol){
    await enter('header .action')
    await enter(submit)
    assert(await page.evaluate(()=>document.activeElement.id==='cuarto'))
    await enter('header .brand')
  }
  await choose('Terraza')
  await enter(submit)
  out.error=await field('error').innerText()
  assert(out.error.trim()&&await field('error').isVisible())
  assert(await page.evaluate(()=>document.activeElement.matches('select:invalid,[aria-invalid=true]')))
  if(width===390)await shot('-error')
  out.omisiones=[]
  for(const [actual,next] of [['personas','noches'],['noches','interes']]){
    await tabTo('#'+actual)
    await page.keyboard.press('1')
    await enter(submit)
    assert.equal(await page.evaluate(()=>document.activeElement.id),next)
    out.omisiones.push(await field('error').innerText())
  }
  async function complete(personas,noches,interes,room,total){
    for(const [id,val] of Object.entries({personas,noches,interes})){
      await tabTo('#'+id)
      await page.keyboard.press(val[0].toLowerCase())
      assert.equal(await field(id).inputValue(),val)
    }
    await enter(submit)
    await field('resumen').waitFor()
    assert(await page.evaluate(()=>document.activeElement.matches('#resumen h2:focus-visible')&&getComputedStyle(document.activeElement).outlineStyle!=='none'))
    const text=await field('resumen').innerText()
    out.estados.push(text)
    assert(text.includes(room)&&text.toLowerCase().includes(interes.toLowerCase()),text)
    assert(text.replace(/[, .]/g,'').includes(total),text)
    await shot('-resumen-'+room.toLowerCase())
    await enter(edit)
    for(const [id,val] of Object.entries({personas,noches,interes}))assert.equal(await field(id).inputValue(),val)
  }
  await complete('2','7','Paseo','Terraza','17500')
  if(sol){
    await enter('header .brand')
    await choose('Patio')
    assert.equal(await field('cuarto').inputValue(),'Patio')
  }
  else{
    await enter('#cambiar')
    await choose('Patio')
  }
  await complete('1','1','Descanso','Patio','1800')
  return out
}
