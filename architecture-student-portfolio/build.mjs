import fs from 'node:fs'
import {studies} from './fuente/estudios.mjs'
import {projects,route,code,fmt} from './fuente/datos.mjs'
import {drawing} from './fuente/planos.mjs'
fs.mkdirSync('dist',{recursive:true})
fs.cpSync('publico','dist',{recursive:true})
const out=(file,data)=>fs.writeFileSync('dist/'+file,data)
const mark='<svg aria-hidden="true" viewBox="0 0 119 108"><path fill="currentColor" d="M0 0H19V108H0ZM29 0H49L79 108H59Z"/><path fill="#bf795d" d="M96 0H116L86 108H66Z"/></svg>'
const list=projects.map((p,i)=>`<a href="${route(i)}"><span class="key">${code(i)}</span><strong>${p.title}</strong><span>${p.type}</span><b>↗</b></a>`).join('')
const menu=`<section class="works" id="obras"><h2>Obra seleccionada</h2>${list}</section>`
function layout(title,content,profile=false){
 return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; form-action 'none'; connect-src 'none'; object-src 'none'; base-uri 'none'">
<title>${title} · Inés Valdés — Arquitectura</title>
<link rel="stylesheet" href="estilo.css">${profile?'':'<script defer src="app.js"></script>'}</head>
<body><a class="skip" href="#principal">Saltar al contenido</a>
<header><a class="marca" href="index.html">${mark}INÉS VALDÉS</a><nav aria-label="Principal"><a href="#obras">Proyectos</a>${profile?'':'<a href="#planos">Planos</a>'}<a href="perfil.html" ${profile?'aria-current="page"':''}>Perfil</a></nav></header>
<main id="principal">${content}${menu}</main>
<footer><span>Portafolio académico ficticio</span><a href="perfil.html#creditos">Créditos y alcance</a><a href="#principal">↑ Volver arriba</a></footer>
${profile?'':'<dialog aria-label="Ampliación"><div class="dialogbar"><button data-out aria-label="Alejar lámina">−</button><output>100 %</output><button data-in aria-label="Acercar lámina">+</button><button data-close>Cerrar ×</button></div><div class="pan" tabindex="0" role="region" aria-label="Lámina desplazable"><img alt=""></div></dialog>'}</body></html>`
}
const action=(id,label,symbol)=>`<button data-do="${id}" aria-label="${label}" title="${label}">${symbol}</button>`
const mode=(id,title)=>`<button data-mode="${id}" aria-pressed="${id==='split'}">${title}</button>`
const zoom=(src,alt,loading='lazy')=>`<a class="zoom" href="${src}" aria-label="Ampliar · ${alt}"><img src="${src}" alt="${alt}" loading="${loading}"><span>Ampliar ↗</span></a>`
for(const [i,p] of projects.entries()){
 const files=[...p.levels.map((label,j)=>['planta'+j,label,'p'+j]),['corte','Corte A–A','sec'],['alzado','Alzado','elev']]
 const docs=files.map(([id,title,v],j)=>{
  const name=p.key+'-'+id+'.svg'
  out(name,drawing(i,v))
  const note=j<p.levels.length?p.notes[j]:v==='sec'?'La sección muestra el lleno y el vacío a lo largo de A–A. Las cotas de altura parten de la cara superior del suelo.':'Proyección frontal hacia el acceso. El color distingue los filtros de madera y los paños acristalados.'
  return `<article id="${id}" class="sheet"><div><span class="key">${v==='sec'?'S':v==='elev'?'AL':'P'} — ${code(j)}</span><h3>${title}</h3><p>${note}</p><p class="fine">Cotas de proyecto en metros · Barra gráfica de 5 m · Estudio conceptual</p><a class="under" href="#maqueta">Volver a la maqueta ↑</a></div>${zoom(name,p.title+' · '+title)}</article>`
 })
 const content=`<section id="maqueta" class="lab" data-project="${i}">
 <div class="field"><div class="caption"><span class="key">AX — ${code(i)}</span><span class="viewLabel">Despiece</span><button id="mover" aria-pressed="false">Mover</button><button id="ampliar" aria-pressed="false">Ampliar ↗</button></div>
 <div class="stage"><img class="poster" src="${p.key}.webp" fetchpriority="high" alt="Maqueta conceptual de ${p.title}. ${p.intro.split('.')[0]}."></div>
 <div class="tools live" role="group" aria-label="Manejo de cámara">
 ${action('left','Girar a la izquierda','↶')}${action('right','Girar a la derecha','↷')}${action('up','Vista superior','↑')}${action('down','Bajar la vista','↓')}<i></i>${action('minus','Alejar','−')}${action('plus','Acercar','+')}${action('reset','Restablecer cámara','⟲')}</div>
 <span class="fallback">Vista estática · Planos disponibles debajo</span></div>
 <article class="side"><div class="intro"><span class="key">${code(i)} &nbsp; / &nbsp; ${p.type}</span><h1>${p.title}</h1><p class="note" aria-live="polite">${p.intro.split(".")[0]}. Consulta las láminas y las perspectivas.</p></div>
 <div class="controls live"><div hidden>${mode("eye0","Vista 1")}${mode("eye1","Vista 2")}</div><div class="switch">${mode('whole','Conjunto')}${mode('split','Despiece')}</div>
 <div class="levels">${p.levels.map((n,j)=>mode('f'+j,n+'<span>'+(j?'+':'±')+fmt(j*p.base)+' m ↗</span>')).reverse().join('')}</div></div>
 <a class="sheetLink under" href="#planta0">Consultar planta <b>→</b></a></article></section>
 <div class="strip"><span class="live">Arrastra para girar · Mover para desplazar · Rueda o pellizco para zoom</span><span>Modelo conceptual · ${p.bounds.map(fmt).join(' × ')} m</span></div>
 <section class="narrative" id="estudio"><div><span class="key">Estudio &nbsp; / &nbsp; ${code(i)}</span><h2>${p.concept}</h2><p>${p.text}</p></div><dl>${p.dims.map((x,k)=>k%2?'<dd>'+x+'</dd>':'<dt>'+x+'</dt>').join('')}</dl></section>
 <section class="views" aria-label="Perspectivas de ${p.title}">${p.views.map(([name],k)=>`<figure>${zoom(p.key+'-v'+k+'.webp',p.title+' · '+name)}<figcaption><span>V — ${code(k)} &nbsp; / &nbsp; ${name}</span><a class="live eye" href="#maqueta" data-eye="eye${k}">Mirar en 3D ↗</a></figcaption></figure>`).join('')}</section>
 ${studies(i,out)}<section id="planos"><h2>Documentación</h2>
 <nav class="docs" aria-label="Documentos de ${p.title}">${files.map(([id,title])=>`<a href="#${id}">${title}</a>`).join('')}</nav>
 <div class="sheets">${docs.reverse().join('')}</div>
 <p class="fine">Ejercicio académico ficticio. Las dimensiones describen el modelo y no se han verificado para construcción.</p></section>`
 out(route(i),layout(p.title,content))
}
out('perfil.html',layout('Perfil',`<section class="profile"><article><span class="key">Estudiante de arquitectura · Perfil ficticio</span><h1>Inés Valdés</h1><p>Me interesa cómo se comparte el espacio. En Mazatlán, la sombra de una galería o el borde de un paseo pueden cambiar dónde nos detenemos y con quién conversamos.</p><h2>Método</h2><p>Trazo el recorrido, lo compruebo en sección y construyo una maqueta. Vuelvo a la altura de los ojos para ver qué se alcanza a distinguir desde el acceso.</p><a class="under" href="#cv">CV de demostración ↓</a></article><figure><img src="contexto.jpg" alt="Vista cenital de la playa y del pavimento del Malecón de Mazatlán en 2009"><figcaption>Archivo · Mazatlán, 2009 · Wonderlane</figcaption></figure></section>
<section class="resume" id="cv"><span class="key">Currículum de demostración</span><h2>Inés Valdés</h2><p>Perfil académico conceptual inspirado en el contexto de arquitectura de la UAS en Mazatlán, sin matrícula ni afiliación acreditadas.</p><dl><dt>Intereses</dt><dd>Vivienda colectiva, espacios de lectura y paisaje costero.</dd><dt>Representación</dt><dd>Planta, alzado, corte, axonometría y exploración tridimensional.</dd><dt>Selección</dt><dd>Umbral · Casa Patio · Intersección · Horizonte</dd><dt>Contacto ficticio</dt><dd>ines.valdes@example.invalid</dd></dl><p class="fine">Usa la opción Imprimir del navegador para guardar este CV como PDF.</p></section>
<section id="creditos"><h2>Créditos y alcance</h2><p>Nombre y obras ficticios. Modelos y dibujos originales de la demostración, sin certificación académica o constructiva. Visualizaciones geométricas con Three.js, licencia MIT incluida en el código.</p><p>Texturas CC0 de Poly Haven. Concrete de Rob Tuytel, Wood Floor y Wood Textured Concrete de Dimitrios Savva. Mapas reducidos y adaptados.</p><p>Malecón de Mazatlán, “Malecon from above…”, Wonderlane, 11 de mayo de 2009. Wikimedia Commons. Recorte y reducción. CC BY 2.0 · https://creativecommons.org/licenses/by/2.0/</p><p class="fine">Original · https://commons.wikimedia.org/wiki/File:Malecon_from_above,_footpaths_in_sand,_art_of_the_colored_concrete_boardwalk,_golden_sand,_sea_wall,_planter,_lamp,_rocks,_orange,_yellow,_South_Mazatlan,_Sinaloa,_Mexico.jpg</p></section>`,true))
