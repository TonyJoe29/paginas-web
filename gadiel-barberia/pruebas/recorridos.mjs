import assert from 'node:assert/strict'
import { baseURL, chromium, dir, guardar, servicios, validarServicio, ventana } from './base.mjs'

const checks = []
for (const [path, method, status] of [['server.mjs', 'GET', 404], ['', 'POST', 405]]) {
  const resp = await fetch(baseURL + path, { method, redirect: 'error' })
  assert.equal(resp.status, status)
  assert.equal(await resp.text(), '')
}
checks.push('frontera')
const browser = await chromium.launch()
try {
  const page = await ventana(browser, 390, 844)
  await page.goto(baseURL)
  const radios = page.locator('input[name=servicio]')
  const resumen = page.locator('#resumen')
  const dialog = page.getByRole('dialog')
  assert.equal(await radios.count(), 3)
  assert(await radios.first().isChecked())
  for (const [i, opcion] of servicios.entries()) {
    const fila = page.locator('fieldset label').nth(i)
    validarServicio(await fila.innerText(), opcion)
    assert((await fila.boundingBox()).height >= 24)
  }
  validarServicio(await resumen.innerText(), servicios[0])
  checks.push('carta')

  for (let i = 0; i < 5 && !await page.locator('input:focus-visible').count(); i++) {
    await page.keyboard.press('Tab')
  }
  assert(await radios.first().evaluate(el => el.matches(':focus-visible')))
  await page.screenshot({ path: dir + '/foco.png', fullPage: true })
  for (const i of [1, 2]) {
    await page.keyboard.press('ArrowDown')
    assert(await radios.nth(i).isChecked())
    validarServicio(await resumen.innerText(), servicios[i])
  }
  await page.keyboard.press('Tab')
  assert(await page.locator('#simular:focus-visible').count())
  checks.push('teclado')
  await page.keyboard.press('Enter')
  await dialog.waitFor()
  validarServicio(await dialog.innerText(), servicios[2])
  assert.match(await dialog.innerText(), /No se creó ninguna cita/)
  assert(await page.locator('#volver:focus').count())
  assert(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth))
  await page.screenshot({ path: dir + '/cierre.png' })
  checks.push('simulación')

  await page.keyboard.press('Escape')
  await page.locator('#simular:focus').waitFor()
  assert(!await dialog.isVisible())
  for (const i of [0, 1, 2]) {
    await page.locator('fieldset label').nth(i).click()
    await page.locator('#simular').click()
    validarServicio(await dialog.innerText(), servicios[i])
    await page.locator('#volver').click()
    await page.locator('#simular:focus').waitFor()
    assert(!await dialog.isVisible())
    assert(await radios.nth(i).isChecked())
  }
  assert.equal(page.url(), baseURL)
  assert.deepEqual(await page.context().cookies(), [])
  checks.push('regreso')
  await page.locator('a[href="#visita"]').first().click()
  await page.waitForURL(baseURL + '#visita')
  await page.waitForFunction(() => document.querySelector('#visita').getBoundingClientRect().top < innerHeight)
  checks.push('visita')
  await page.context().close()
  guardar('recorridos', { checks })
} finally {
  await browser.close()
}
