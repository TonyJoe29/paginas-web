import assert from 'node:assert/strict'
import { browser, abrir, registrar, baseURL, dir } from './comun.mjs'
import { existsSync } from 'node:fs'

const paginas = [], enlaces = [], interacciones = []

function observar() {
  window.medidas = {lcpMs:null, cls:0}
  new PerformanceObserver(lista => {
    window.medidas.lcpMs = lista.getEntries().at(-1).startTime
  }).observe({type:'largest-contentful-paint', buffered:true})
  // Suma conservadora de cambios inesperados durante la carga.
  new PerformanceObserver(lista => {
    for (const entrada of lista.getEntries()) {
      if (!entrada.hadRecentInput) window.medidas.cls += entrada.value
    }
  }).observe({type:'layout-shift', buffered:true})
}

async function revisar(width, js) {
  const p = await abrir(width, js)
  if (js) await p.addInitScript(observar)
  await p.goto(baseURL)
  if (js) {
    await p.waitForFunction(() => window.medidas.lcpMs > 0)
    await p.waitForTimeout(500)
  }
  const datos = await p.evaluate(() => ({
    ancho:document.documentElement.scrollWidth,
    ...window.medidas,
    links:[...document.links].map(a => {
      const url = new URL(a.href)
      const interno = url.origin === location.origin
      const id = decodeURIComponent(url.hash.slice(1))
      const recurso = interno && /^\/fotos\/[a-z]+\.jpg$/.test(url.pathname)
      const ok = interno
        ? recurso || (url.pathname === '/' && !!id && !!document.getElementById(id))
        : a.href === 'tel:+526692303483' ||
          a.href === 'https://www.instagram.com/kaizen_authenticpilates/' ||
          (url.origin === 'https://www.google.com' && url.pathname === '/maps/search/' &&
            url.searchParams.get('query_place_id') === 'ChIJHUmqJWqrmIYRpmstAVa_GsE')
      return {href:a.getAttribute('href'), ok, recurso:recurso ? url.pathname : null}
    })
  }))
  const {links, ...medidas} = datos
  assert(medidas.ancho <= width, 'Desborde a ' + width)
  assert(links.length > 0)
  for (const l of links) if (l.recurso) l.ok = existsSync('dist'+l.recurso)
  paginas.push({ruta:'/', width, js, ...medidas})
  enlaces.push(...links.map(enlace => ({width, js, ...enlace})))
  const nombre = dir + width + (js ? '' : '-sin-js')
  await p.screenshot({path:nombre+'.jpg', quality:88})
  await p.screenshot({path:nombre+'-completa.jpg', quality:84, fullPage:true})
  await p.close()
}

async function movimiento() {
  const p = await abrir(390, true, true)
  await p.goto(baseURL)
  await p.locator('#siguiente').scrollIntoViewIfNeeded()
  const resultado = await p.evaluate(async () => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const activas = []
    const fotogramas = 24
    document.querySelector('#siguiente').click()
    for (let i=0; i<fotogramas; i++) {
      await new Promise(requestAnimationFrame)
      for (const anim of document.getAnimations()) {
        if (anim.playState === 'running') activas.push(anim.effect.getComputedTiming().endTime)
      }
    }
    return {reduce, activas, fotogramas}
  })
  interacciones.push({prueba:'Movimiento reducido', resultado})
  await p.close()
}

try {
  for (const w of [1440,768,390,320]) await revisar(w,true)
  await revisar(390,false)
  await movimiento()
  registrar('browser',{paginas,enlaces,interacciones})
} finally {
  await browser.close()
}
