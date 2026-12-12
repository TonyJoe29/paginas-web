import {seccion} from './src/proceso.mjs'
import {mkdir,writeFile,copyFile,cp} from 'node:fs/promises'
import {proyectos as ps} from './src/proyectos.mjs'
await mkdir('dist',{recursive:true})
await cp('img','dist/img',{recursive:true})
for(const f of ['main.css','app.js','trazo.svg','marca.svg']) await copyFile('src/'+f,'dist/'+f)
const arrow='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 12h19M13 4l8 8-8 8"/></svg>'
const logo=`<a class="brand" href="/" aria-label="Vértice, inicio"><svg viewBox="0 0 58 50" aria-hidden="true"><path d="M0 1h11l19 39-5 10zm16 0h10l5 10-5 11zm14 32L45 1h11L33 49l-5-10z"/></svg><span>VÉRTICE<small>Arquitectura &amp; Construcción</small></span></a>`
const link=(url,text)=>`<a class="link" href="${url}.html">${text}${arrow}</a>`
const img=(p,sizes='100vw',lazy=true)=>`<img src="/img/${p.id}-1120.webp" srcset="${[640,1120,1672].map(w=>'/img/'+p.id+'-'+w+'.webp '+w+'w').join(',')}" sizes="${sizes}" alt="${p.alt}" width="1672" height="941" ${lazy?'loading="lazy"':'fetchpriority="high"'}>`
async function page(id,title,desc,body){
 const home=id==='index'
 const nav=[['index','Inicio'],['proyectos','Proyectos'],['estudio','Estudio'],['estudio#servicios','Servicios']]
 await writeFile('dist/'+id+'.html',`<!doctype html><html lang="es-MX"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; connect-src 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} — Vértice Arquitectura &amp; Construcción</title><meta name="description" content="${desc}"><meta name="robots" content="noindex,nofollow"><link rel="icon" href="/marca.svg"><link rel="stylesheet" href="/main.css"><script defer src="/app.js"></script></head>
<body class="${home?'home':''}"><a href="#contenido" class="skip">Saltar al contenido</a>
<header>${logo}<button id="menu" hidden aria-expanded="false" aria-controls="nav">Menú</button>
<nav id="nav" aria-label="Principal">${nav.map(([k,v])=>`<a href="${k==='index'?'/':k.split('#')[0]+'.html'+(k.includes('#')?'#servicios':'')}" ${k===id?'aria-current="page"':''}>${v}</a>`).join('')}</nav>
<a class="contact" href="/contacto.html">Iniciar proyecto ${arrow}</a></header>
<main id="contenido">${body}</main>
<footer>${logo}<div>Mazatlán, Sinaloa, México<br>estudio@vertice.example</div>${link(id==='contacto'?'proyectos':'contacto',id==='contacto'?'Ver proyectos':'Iniciar proyecto')}<p>Sitio de demostración · Firma ficticia. Proyectos, imágenes y superficies ilustrativos. Contacto sin servicio.</p></footer></body></html>`)
}
const card=p=>`<a class="project" data-category="${p.categoria}" href="${p.id}.html"><div class="frame">${img(p,'(max-width: 700px) 100vw, 50vw')}</div><div class="caption"><h2>${p.nombre}</h2>${arrow}</div>${p.lugar} · ${p.area} m²</a>`
const cards=list=>`<div class="grid">${list.map(card).join('')}</div>`
const slide=p=>`<div class="scene">${img(p,'(max-aspect-ratio: 1/1) 145vh, 100vw',false)}<div class="captionHero"><div class="label">${p.categoria} <i></i> ${p.lugar}</div><h1>${p.nombre}</h1>${link(p.id,'Ver proyecto')}</div></div>`
await page('index','Arquitectura en Mazatlán','Estudio de arquitectura y construcción en el Pacífico mexicano. Conoce seis propuestas conceptuales de Vértice.',`
<section class="hero" aria-label="Proyectos destacados">
<div id="stage" aria-live="polite" aria-atomic="true">${slide(ps[0])}</div>
<div class="controls" hidden><button id="anterior" aria-label="Proyecto anterior">${arrow}</button><button id="siguiente" aria-label="Proyecto siguiente">${arrow}</button>
<span id="counter">01</span><span class="track"></span>06
<div class="thumbs">${ps.map((p,i)=>`<button aria-label="Mostrar ${p.nombre}" aria-pressed="${!i}"><img src="img/${p.id}-200.webp" width="100" height="62" alt=""></button>`).join('')}</div></div>
${ps.map(p=>'<template>'+slide(p)+'</template>').join('')}</section>
<section class="section"><div class="label">Vértice · Mazatlán, México · Desde 2012</div><h2 class="large">Arquitectura y construcción<br>en el Pacífico mexicano.</h2>${link('estudio','Conocer el estudio')}
${cards([ps[1],ps[2]])}${link('proyectos','Todos los proyectos (06)')}</section>`)
await page('proyectos','Proyectos','Portafolio conceptual de vivienda, comercio y hotelería en Sinaloa, Jalisco y Baja California Sur.',`
<section class="section"><div class="label">Portafolio conceptual</div><h1>Proyectos</h1><div hidden class="filters">${['Todos',...new Set(ps.map(p=>p.categoria))].map((c,i)=>`<button data-filter="${c}" aria-pressed="${!i}">${c}</button>`).join('')}<span role="status">6 proyectos</span></div>${cards(ps)}</section>`)
const compare=`<section class="lab"><div class="label">Casa Horizonte · Estudio de luz</div><h2 class="large">Del trazo a la luz</h2>
<div class="switch" hidden><button aria-pressed="false">Trazo y render</button><button aria-pressed="true">Noche y día</button></div>
<div class="compare">${img(ps[0])}<div class="layer">${img({id:'noche',alt:'Vista nocturna ilustrativa de Casa Horizonte'})}<img hidden src="trazo.svg" alt="Dibujo conceptual de las líneas del volado"></div>
<input hidden aria-label="Proporción visible de la capa izquierda" type="range" min="0" max="100" value="50"><span hidden aria-hidden="true" class="handle">↔</span></div>
<p class="guide">Desliza o usa las flechas para comparar las capas. Simulación artística sin validación técnica.</p><noscript>Vista estática. <a href="img/noche-1672.webp">Ver noche</a> · <a href="trazo.svg">Ver trazo</a></noscript></section>`
for(const [i,p] of ps.entries()){
 const next=ps[(i+1)%ps.length]
 await page(p.id,p.nombre,p.tipo+' en '+p.lugar+'. '+p.texto,`
 <article><div class="intro"><a class="label" href="proyectos.html">← Proyectos / ${p.num}</a><h1>${p.nombre}</h1><div class="meta">${p.lugar}<span>${p.tipo}</span>${p.area} m² · Concepto ficticio</div></div>
 <div class="wide">${img(p,'100vw',false)}</div>
 <div class="split"><div><div class="label">Idea rectora</div><h2>${p.titulo}</h2></div><div><p>${p.texto}</p><p>${p.detalle}</p><strong>${p.materiales}</strong></div></div>
 ${i===0?compare:''}
 <div class="next">${link(next.id,'Siguiente proyecto · '+next.nombre)}</div></article>`)
}
const etapas=[['Descubrimiento','Revisamos el terreno, las prioridades y el rango de inversión contigo. Acordamos un programa de espacios y un alcance inicial.'],['Anteproyecto','Comparamos distribuciones, recorridos y orientación con esquemas y vistas de volumen. Elegimos una propuesta y revisamos su costo preliminar.'],['Proyecto arquitectónico','Detallamos plantas, cortes y acabados. Coordinamos estructura e instalaciones con especialistas y preparamos el catálogo de conceptos.'],['Construcción','Organizamos compras y frentes de obra por calendario. Revisamos muestras en sitio y documentamos avances, costos y cambios para tu aprobación.'],['Entrega','Recorremos los espacios contigo, registramos pendientes y reunimos planos actualizados y recomendaciones de mantenimiento.']]
await page('estudio','Estudio y servicios','Nuestro proceso de diseño, coordinación y construcción desde Mazatlán.',`
<section class="section"><div class="label">El estudio · Mazatlán · Desde 2012</div><h1>Construir con el clima.</h1><p class="lead">En Vértice empezamos por leer el terreno. La dirección de la brisa, la sombra de un árbol y la vista desde la calle nos ayudan a decidir dónde abrir una casa y dónde darle intimidad.</p></section>
<div class="wide">${img(ps[4],'100vw',false)}</div>
<section class="split" id="servicios"><div><div class="label">Servicios</div><h2>Del terreno a la entrega</h2><p>Sinaloa, Jalisco y Baja California Sur.</p></div><div>
<h3>Arquitectura</h3><p>Estudiamos el predio y diseñamos viviendas, comercios y hoteles, desde el primer esquema hasta los detalles constructivos.</p>
<h3>Construcción</h3><p>Coordinamos presupuestos, contratistas, supervisión en obra y revisiones de acabados con un calendario de entregas.</p>
<h3>Desarrollo inmobiliario</h3><p>Exploramos la capacidad del terreno, las tipologías de vivienda y las etapas de inversión en conjuntos residenciales y de usos mixtos.</p>${link('contacto','Consultar un servicio')}</div></section>
<section class="lab"><div class="label">Proceso · Cinco etapas</div><h2 class="large">Cómo trabajamos</h2>
${etapas.map(([t,d],i)=>`<details ${i?'':'open'}><summary><small>0${i+1}</small>${t}</summary><div class="step">${seccion(i)}<p>${d}</p></div></details>`).join('')}</section>`)
function select(name,label,values){return `<label>${label}<select required name="${name}"><option value="">Selecciona una opción</option>${values.map(v=>'<option>'+v+'</option>').join('')}</select></label>`}
await page('contacto','Iniciar proyecto','Simula una consulta de arquitectura y construcción sin enviar datos.',`
<section class="split inquiry"><div><div class="label">Contacto · Demostración</div><h1>Iniciar proyecto</h1><p>Explora una consulta con datos ficticios. No incluyas información personal. Nada se guarda ni se envía.</p>Mazatlán, Sinaloa<br>estudio@vertice.example</div>
<form autocomplete="off" hidden>
${select('tipo','Tipo de proyecto',['Casa','Desarrollo residencial','Comercio y usos mixtos','Hotel','Otro'])}
${select('servicio','Servicio de interés (opcional)',['Diseño arquitectónico','Construcción','Diseño y construcción','Desarrollo inmobiliario']).replace('required','')}
${select('presupuesto','Inversión estimada en MXN',['Menos de 3 millones','De 3 a menos de 8 millones','De 8 a 15 millones','Más de 15 millones','Por definir'])}
${select('ubicacion','Ubicación del proyecto',['Sinaloa','Jalisco','Baja California Sur','Otra región'])}
<label>Descripción (opcional)<textarea maxlength="600" rows="3" placeholder="Ejemplo ficticio: una casa con patio central"></textarea></label><button type="submit">Simular consulta ${arrow}</button><div role="status" tabindex="-1"></div><button type="reset" hidden>Nueva consulta</button></form><noscript>Activa JavaScript para probar el formulario local. Puedes consultar los servicios sin activarlo.</noscript></section>`)
await page('404','Página no encontrada','Página no encontrada',`<section class="section"><h1>Página no encontrada</h1><a href="/">Volver al inicio</a></section>`)
