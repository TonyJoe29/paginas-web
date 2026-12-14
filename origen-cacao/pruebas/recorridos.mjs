import assert from 'node:assert/strict'
import {captura, ejecutar} from './entorno.mjs'

async function tabular(page, destino) {
  for (let i = 0; i < 50; i++) {
    await page.keyboard.press('Tab')
    if (await destino.evaluate(el => el === document.activeElement)) {
      assert.ok(await destino.evaluate(el => el.matches(':focus-visible')))
      return
    }
  }
  assert.fail('Control inaccesible con Tab ' + destino)
}

async function privacidad(page) {
  assert.equal(await page.locator('input[type=email],input[type=tel],input[type=password],textarea').count(), 0)
  assert.deepEqual(await page.context().cookies(), [])
  assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length]), [0, 0])
}

await ejecutar('recorridos', async (report, abrir) => {
  const checks = report.checks = []
  const page = await abrir(1440)
  await page.goto(report.baseURL)
  const ver = page.locator('#ver')
  const panel = page.locator('#panel')
  const total = async (valor) => {
    const texto = await panel.locator('#total').innerText()
    assert.ok(texto.includes(String(valor)), 'Total incorrecto ' + texto)
  }
  await tabular(page, ver)
  await captura(page, 'teclado')
  await page.keyboard.press('Enter')
  await panel.waitFor()
  assert.ok(await panel.evaluate(d => d.contains(document.activeElement)))
  await page.keyboard.press('Escape')
  await panel.waitFor({state: 'hidden'})
  assert.ok(await ver.evaluate(el => el === document.activeElement))
  checks.push('Teclado')

  report.cambios = await page.evaluate(async () => {
    const muestra = document.querySelector('#muestra')
    const valores = [muestra.dataset.index]
    for (const selector of ['#next', '#prev']) {
      document.querySelector(selector).click()
      await new Promise(requestAnimationFrame)
      valores.push(muestra.dataset.index)
    }
    return valores
  })
  assert.deepEqual(report.cambios, ['0','1','0'])
  await page.evaluate(() => Promise.all(document.getAnimations()
    .filter(a => Number.isFinite(a.effect.getComputedTiming().endTime))
    .map(a => a.finished.catch(() => {}))))
  assert.equal(await page.locator('#muestra').getAttribute('data-index'), '0')
  checks.push('Interrupción')

  await ver.click()
  await panel.locator('.add').waitFor()
  await captura(page, 'producto')
  await panel.locator('.add').click()
  await total(145)
  checks.push('Producto')
  await panel.locator('.plus').click()
  await total(290)
  await panel.locator('.minus').click()
  await total(145)
  checks.push('Cantidades')
  await panel.locator('.remove').click()
  assert.ok(!await panel.locator('#finish').isVisible() || await panel.locator('#finish').isDisabled())
  await captura(page, 'vacia')
  await panel.locator('.close').click()
  await ver.click()
  await panel.locator('.add').click()
  await panel.locator('.minus').click()
  await panel.locator('#explorar').click()
  await panel.waitFor({state:'hidden'})
  await page.waitForURL(report.baseURL+'#tabletas')
  assert.equal(await page.locator('#count').innerText(),'0')
  checks.push('Bolsa vacía')

  const movil = await abrir(320)
  await movil.goto(report.baseURL)
  report.posiciones = await movil.evaluate(() => {
    const rect = id => document.querySelector(id).getBoundingClientRect()
    return [0,1,2].map(i => {
      const pos = {i, y:rect('#next').top, accion:rect('#ver').bottom}
      document.querySelector('#next').click()
      return pos
    })
  })
  assert.equal(new Set(report.posiciones.map(p=>p.y)).size,1)
  assert.ok(report.posiciones.every(p=>p.accion<=640))
  await movil.locator('#next').click()
  await movil.locator('#ver').click()
  assert.match(await movil.locator('#titulo').innerText(),/leche/)
  await movil.locator('.close').click()
  for (const i of [0,1]) {
    await movil.locator('#tabletas article .add').nth(i).click()
    await movil.locator('#panel .close').click()
  }
  await movil.locator('#bag').click()
  assert.match(await movil.locator('#panel #total').innerText(), /275/)
  assert.ok(await movil.locator('#panel').evaluate(d => d.scrollWidth <= d.clientWidth))
  await captura(movil, 'bolsa-320')
  await movil.locator('#finish').click()
  await movil.getByText(/Simulación completada/i).first().waitFor()
  await captura(movil, 'confirmacion-320')
  await movil.locator('#panel .close').click()
  await movil.locator('#bag').click()
  assert.equal(await movil.locator('#panel .remove').count(), 0)
  checks.push('Simulación')
  await privacidad(page)
  await privacidad(movil)
  checks.push('Privacidad')
})
