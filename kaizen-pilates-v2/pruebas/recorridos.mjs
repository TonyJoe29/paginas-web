import assert from 'node:assert/strict'
import { browser, abrir, registrar, baseURL, dir } from './comun.mjs'

const checks = []
try {
  const p = await abrir(390,true,true)
  await p.goto(baseURL)
  await p.locator('#abrir').press('Enter')
  assert(await p.locator('input[value=privada]').isChecked())
  await p.keyboard.press('Escape')
  await p.locator('#visita .consulta').press('Enter')
  await p.locator('#preparar').press('Enter')
  assert((await p.locator('#error').innerText()).trim())
  await p.keyboard.press('Escape')
  await p.locator('dialog[open]').waitFor({state:'hidden'})
  checks.push('Selección requerida')
  for (const tipo of ['privada','duo']) {
    const enlace = p.locator('a[href="#' + tipo + '"]').first()
    await enlace.press('Enter')
    await p.waitForURL(baseURL+'#'+tipo)
    await p.locator('#' + tipo + '[aria-pressed="true"]').waitFor()
    await p.waitForFunction(id => document.activeElement.id === id, tipo)
    assert.equal(await p.locator('#clases [aria-pressed="true"]').count(),1)
  }
  checks.push('Modalidades')

  const original = await p.locator('#foto').getAttribute('src')
  assert(original)
  await p.locator('#siguiente').click()
  await p.waitForFunction(src => document.querySelector('#foto').getAttribute('src') !== src, original)
  await p.locator('#foto').evaluate(img => img.decode())
  await p.screenshot({path:dir+'galeria.jpg'})
  await p.locator('#anterior').press('Enter')
  await p.waitForFunction(src => document.querySelector('#foto').getAttribute('src') === src, original)
  checks.push('Galería')

  const peticiones = []
  p.on('request', req => peticiones.push(req.resourceType()))
  await p.locator('#abrir').press('Enter')
  await p.locator('dialog[open]').waitFor()
  assert(await p.locator('input[name=tipo][value=duo]').isChecked())
  await p.locator('#preparar').press('Enter')
  const texto = p.locator('#mensaje')
  await texto.waitFor()
  assert.match(await texto.inputValue(),/dúo/i)
  const extra = ' Prefiero por la tarde.'
  await texto.fill(await texto.inputValue() + extra)
  await p.locator('#editar').click()
  await p.locator('input[name=tipo][value=privada]').check()
  await p.locator('#preparar').click()
  assert.match(await texto.inputValue(),/privada/i)
  assert((await texto.inputValue()).includes(extra),'Se perdió la edición')
  await p.screenshot({path:dir+'consulta.jpg'})
  assert.equal(await p.locator('#privada').getAttribute('aria-pressed'),'true')
  await texto.fill('Tengo una duda sobre mi sesión privada.')
  await p.locator('#editar').click()
  await p.locator('input[value=duo]').check()
  await p.locator('#preparar').click()
  assert.equal(await texto.inputValue(),'Tengo una duda sobre mi sesión privada.')
  assert(await p.locator('#aviso').isVisible())
  assert.equal(await p.locator('#duo').getAttribute('aria-pressed'),'true')
  await p.keyboard.press('Escape')
  await p.locator('dialog[open]').waitFor({state:'hidden'})
  assert(await p.locator('#abrir').evaluate(b => document.activeElement === b))
  assert.deepEqual(peticiones.filter(tipo => tipo !== 'image'),[])
  checks.push('Consulta sin envío')
  await p.close()

  const sinJS = await abrir(390,false)
  await sinJS.goto(baseURL)
  for (const id of ['privada','duo']) {
    await sinJS.locator('a[href="#'+id+'"]').first().click()
    await sinJS.waitForURL(baseURL+'#'+id)
    assert(await sinJS.locator(id==='duo' ? '#pareja' : '#individual').isVisible())
  }
  checks.push('Sin JavaScript')
  await sinJS.close()
  registrar('recorridos',{checks})
} finally {
  await browser.close()
}
