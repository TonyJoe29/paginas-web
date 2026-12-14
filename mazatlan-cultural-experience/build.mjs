import {mkdirSync, readFileSync, writeFileSync, copyFileSync} from 'node:fs'
import {cronicas} from './contenido.mjs'

const fuentes = JSON.parse(readFileSync('fuentes.json','utf8'))
const numero = n => String(n).padStart(2,'0')
const marca = '<svg viewBox="0 0 40 40" aria-hidden="true">'+Array.from({length:12},(_,i)=>
  '<path fill="'+(i%2?'#BF2549':'#211633')+'" transform="rotate('+i*30+' 20 20)" d="M20 16L17 1H23Z"/>').join('')+'</svg>'
const titulo = ([a,b]) => `<h1>${a} <span>${b}</span></h1>`
const link = (c,hash='') => c.ruta+'.html'+hash
mkdirSync('dist/arte',{recursive:true})
copyFileSync('estilo.css','dist/estilo.css')
for(const c of cronicas) copyFileSync('arte/'+c.imagen+'.svg','dist/arte/'+c.imagen+'.svg')

function pagina(ruta,nombre,contenido) {
  const enInicio = ruta==='index'
  const nav = [['cronicas','Crónicas'],['paseos','Paseos'],['fuentes','Fuentes']]
    .map(([id,label])=>`<a href="${id==='cronicas'?'#cronicas':id+'.html'}"${ruta===id?' aria-current="page"':''}>${label}</a>`).join('')
  const html = `<!doctype html>
<html lang="es-MX"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'none'; form-action 'none'; connect-src 'none'; object-src 'none'; base-uri 'none'">
<title>${nombre} · Mazatlán, ciudad en celebración</title>
<link rel="stylesheet" href="estilo.css">
</head><body id="arriba">
<a class="salto" href="#contenido">Saltar al contenido</a>
<header><a class="marca" href="index.html" aria-label="Mazatlán, inicio">${marca}Mazatlán</a>
<span class="firma">Ciudad en celebración</span><nav aria-label="Principal">${nav}</nav></header>
<main id="contenido" tabindex="-1">${contenido}</main>
<nav class="coleccion" id="cronicas" tabindex="-1" aria-label="Todas las crónicas">
<h2>Crónicas del puerto</h2>
<div class="lista">${cronicas.map((c,i)=>`<a href="${link(c)}"${c.ruta===ruta?' aria-current="page"':''}>
<img width="960" height="500" loading="lazy" alt="" src="arte/${c.imagen}.svg">
<span class="rotulo">${numero(i+1)} · ${c.tema}</span><strong>${c.titulo.join(' ')}</strong>
${c.ruta===ruta?'<span class="actual">Estás aquí</span>':''}</a>`).join('')}</div>
</nav>
<footer><span>Guía cultural independiente · Demo no oficial</span>
<a href="${enInicio?'paseos.html':'index.html'}">${enInicio?'Elegir un paseo':'Volver a Olas Altas'}</a>
<a href="#arriba">Subir ↑</a></footer></body></html>`
  writeFileSync('dist/'+ruta+'.html',html)
}

for(const c of cronicas){
  const indice=c.partes.map(([id,nombre],i)=>`<a href="#${id}"><b>${numero(i+1)}</b>${nombre}</a>`).join('')
  const partes=c.partes.map(([id,,etiqueta,pregunta,parrafos,refs])=>`
    <section id="${id}" tabindex="-1">
      <div class="rotulo">${etiqueta}</div>
      <h2>${pregunta}</h2>
      ${parrafos.map(p=>`<p>${p}</p>`).join('')}
      <div class="notas"><span>Fuentes ${refs.map(n=>`<a aria-label="Fuente ${n}, ${fuentes[n][1]}" href="fuentes.html#f${n}">[${n}]</a>`).join(' ')}</span>
      <a href="#indice" aria-label="Índice de la crónica, volver desde ${pregunta}">↑ Índice</a></div>
    </section>`).join('')
  pagina(c.ruta,c.titulo.join(' '),`${titulo(c.titulo)}
<div class="pagina">
  <nav id="indice" tabindex="-1" aria-label="Índice de la crónica">
    <div class="rotulo">Índice de la crónica</div>${indice}
  </nav>
  <article aria-label="${c.tema}">
    <figure><img src="arte/${c.imagen}.svg" alt="" width="960" height="500" fetchpriority="high">
      <figcaption>${c.pie}<span>Ilustración</span></figcaption>
    </figure>${partes}
    <div class="salida"><div class="rotulo">Para tu visita</div><p>${c.paseo}</p><a href="paseos.html">Elegir un paseo →</a></div>
  </article>
  <aside aria-label="Referencias de la crónica">${c.margen.map(([n,d])=>`<div><strong>${n}</strong>${d}</div>`).join('')}
    <small>Guía independiente<br>Edición no oficial</small>
  </aside>
</div>`)
}

const planes = [
  ['Entre fachadas y música','Centro Histórico','Para quien prefiere plazas, arquitectura y teatro.',[
    [1,'fachadas','Catedral','Compara las torres con los balcones de las calles cercanas.'],
    [1,'machado','Plazuela Machado','Haz una pausa frente al teatro. Consulta su cartelera si te interesa entrar.'],
    [0,'memoria','Olas Altas','Acércate al paseo y reconoce la bahía de la conmemoración.']]],
  ['Oficios y sabores','Playa Norte y Centro','Para conocer el puerto desde el trabajo y la cocina.',[
    [3,'pesca','Paseo Claussen','Observa el embarcadero desde el espacio público.'],
    [3,'mercado','Mercado Pino Suárez','Busca las calles Aquiles Serdán y Melchor Ocampo. Pregunta por productos de temporada.'],
    [3,'aguachile','Una mesa de mariscos','Compara la preparación de la casa con la versión que cuenta la crónica.']]],
  ['Del mar a la tribuna','Litoral y estadio','Para combinar paisaje y deporte. Prevé traslados entre zonas.',[
    [3,'acuario','Gran Acuario','Revisa acceso y horarios en la página del recinto antes de salir.'],
    [4,'faro','Malecón','Busca el perfil de las islas desde el paseo.'],
    [4,'venados','Teodoro Mariscal','Añade esta parada solo con un juego confirmado. Si no hay partido, termina junto al mar.']]]
]
pagina('paseos','Paseos por Mazatlán',`${titulo(['Paseos por','Mazatlán'])}
<div class="lectura"><p>Elige un tema y abre sus tres paradas. Son propuestas editoriales que puedes combinar. Verifica distancias, traslados, accesibilidad y horarios con cada recinto.</p>
${planes.map(([nombre,zona,motivo,pasos],i)=>`<div class="plan">
<a class="opcion" id="opcion-${i+1}" href="#paseo-${i+1}"><span class="rotulo">${numero(i+1)} · ${zona}</span><strong>${nombre}</strong>${motivo}</a>
<div class="paradas" id="paseo-${i+1}" role="region" aria-labelledby="nombre-${i+1}" tabindex="-1">
<h2 id="nombre-${i+1}">${nombre}</h2>
<ol>${pasos.map(([n,id,lugar,idea])=>`<li><a href="${link(cronicas[n],'#'+id)}">${lugar} →</a><p>${idea}</p></li>`).join('')}</ol>
<a class="cerrar" href="#opcion-${i+1}" aria-label="Cerrar paseo y volver a la lista, ${nombre}">Cerrar paseo y volver a la lista ↑</a>
</div></div>`).join('')}
<p><a href="fuentes.html">Consultar fuentes y recintos →</a></p></div>`)

pagina('fuentes','Fuentes y créditos',`${titulo(['Fuentes','y créditos'])}
<div class="lectura"><p>Guía independiente de Mazatlán, Sinaloa. Consulta editorial del 14 de diciembre de 2026. Las fechas de las crónicas pertenecen al archivo. Los enlaces externos abren los sitios de sus autores.</p>
<p>Ilustraciones originales de esta edición. Son interpretaciones del paisaje y de la vida del puerto. Para localizar un sitio consulta un plano actualizado.</p>
<h2>Para organizar tu visita</h2>
<ul class="consulta">
<li><a href="#f8">Gran Acuario · Acceso y horarios</a></li>
<li><a href="#f28">Venados · Calendario de juegos</a></li>
<li><a href="#f27">Carnaval · Portal del organizador</a></li>
</ul>
<p>En el portal del Carnaval busca «Calendario» y comprueba el año de la edición. Para conocer el origen de la fiesta, consulta la <a href="#f25">historia del Carnaval</a>.</p>
<h2>Documentación</h2>
${Object.entries(fuentes).map(([n,[autor,tema,url]])=>`<div class="fuente" id="f${n}" tabindex="-1"><span class="rotulo">[${n}] · ${autor}</span>
<a href="${url.replaceAll('&','&amp;')}" rel="noreferrer external">${tema} ↗</a></div>`).join('')}
</div>`)
