const fs=require('fs')
const src=fs.readFileSync('../investigacion/INVENTARIO.md','utf8').match(/https:\/\/commons[^)]+/)[0]
const mark='<svg viewBox="0 0 119 108" aria-hidden="true"><path fill="currentColor" d="M0 0H19V108H0ZM29 0H49L79 108H59Z"/><path fill="#bf795d" d="M96 0H116L86 108H66Z"/></svg>'
const img=(src,alt,cls='')=>`<img class="${cls}" src="${src}" alt="${alt}">`
const gallery='../marca/galeria.jpg',axon='../marca/axonometria.jpg',slice='../marca/corte.svg',walk='medios/pasarela.webp'
const go=(id,label)=>`<a class="action" href="#${id}">${label}<b aria-hidden="true">→</b></a>`
const nav=(list,current)=>'<nav aria-label="Vistas del proyecto" class="tabs">'+list.map(([id,label])=>`<a href="#${id}" ${id===current?'aria-current="page"':''}>${label}</a>`).join('')+'</nav>'
const lead='<span class="tag">U — 01 &nbsp; / &nbsp; Residencia estudiantil</span>'
const galleryAlt='Galería de Umbral con columnas de concreto, árboles y puentes en altura.'
const axAlt='Dos alas de habitaciones separadas por un patio, unidas al fondo en cada nivel.'
const cutAlt='Corte transversal A–A. A cada lado del patio se superponen planta baja y tres niveles de habitaciones.'
const floorNames=['Planta baja','Nivel 01','Nivel 02','Nivel 03']
const floorTexts=['Las dos alas dejan libre el centro. Desde el acceso se ven los árboles y las escaleras al fondo del patio.','El primer puente une las galerías. Cada puerta se abre hacia el patio común.','Los módulos se repiten en ambas alas. Las galerías interiores dejan las fachadas exteriores para las ventanas.','La última galería queda bajo la cubierta. Desde aquí se leen los puentes superpuestos y el vacío central.']
const levelTabs=floorNames.map((n,i)=>['planta'+i,i?'N0'+i:'PB'])
function sheet(i,third){
 const level=i<4,id=level?'planta'+i:i===4?'corte':'alzado'
 const title=level?floorNames[i]:i===4?'Corte A–A':'Alzado de acceso'
 const desc=level?floorTexts[i]:i===4?'El corte atraviesa las dos alas. Los puentes del fondo se ven en gris, detrás del plano de corte.':'Los filtros verticales protegen los extremos de las habitaciones. Entre los dos cuerpos queda abierta la entrada al patio.'
 const file=level?'medios/p'+i+'.svg':i===4?slice:'medios/alzado.svg'
 return [id,`<div class="sheet"><article>${lead}<h2>${title}</h2><p>${desc}</p>
 ${nav([...levelTabs,['corte','Corte'],['alzado','Alzado']],id)}
 <details><summary>Leer el dibujo</summary><p>${level?'El acceso está abajo. La línea óxido A–A señala el corte transversal. En los niveles altos, el sombreado marca la circulación común. La distribución modular se repite.':i===4?'La línea blanca indica elementos cortados. Los trazos finos representan la proyección del fondo.':'La vista frontal mira hacia las escaleras al fondo del patio. El óxido señala filtros de madera.'}</p></details>
 ${go(third?(level?'nivel'+i:'inicio'):'inicio',third?'Ver en la maqueta':'Volver al registro')}</article>
 <figure>${img(file,level?title+' de Umbral. '+desc:i===4?cutAlt:desc)}<figcaption>U01 &nbsp; / &nbsp; ${title} &nbsp; · &nbsp; Esquema sin escala</figcaption><details class="zoom"><summary>Ampliar dibujo</summary><div tabindex="0" role="region" aria-label="Detalle desplazable">${img(file,title+" de Umbral, vista ampliada")}</div></details></figure></div>`]
}
const profile=`<div class="profile"><article><span class="tag">Perfil &nbsp; / &nbsp; Mazatlán</span><h2>Inés Valdés</h2><p>Estudio cómo cambia la relación con otras personas al pasar de una habitación a una galería o de una galería al patio.</p><p>Primero dibujo el recorrido. Después lo compruebo en planta, en corte y desde la altura de quien lo camina.</p><details><summary>Sobre este portafolio</summary><p>Perfil ficticio de estudiante. Los ejercicios son conceptuales y no representan entregas universitarias ni edificios construidos. Imágenes de modelo en Three.js con materiales CC0 de Poly Haven, Rob Tuytel y Dimitrios Savva.</p></details>${go('inicio','Volver a Umbral')}</article><figure><picture><source media="(max-width:620px)" srcset="pruebas/foto-390.jpg">${img('pruebas/foto-1440.jpg','Vista cenital de la playa y del pavimento del Malecón de Mazatlán en 2009.')}</picture><figcaption>Contexto urbano &nbsp; / &nbsp; Archivo de 2009<br><a href="${src}">Malecón de Mazatlán · Wonderlane</a> · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> · Recorte</figcaption></figure></div>`
function write(index,name,items,entry){
 const head=`<header><a class="brand" href="#inicio">${mark}INÉS VALDÉS</a><nav class="headnav" aria-label="Principal"><a href="#${entry[0]}">${entry[1]}</a><a href="#perfil">Perfil</a></nav></header>`
 const foot='<footer><span>Portafolio académico ficticio</span><span>Umbral &nbsp; / &nbsp; Estudio conceptual</span><a href="#inicio">↑ Inicio</a></footer>'
 const pages=[...items,['perfil',profile]].map(([id,content])=>`<section id="${id}" tabindex="-1" aria-label="${name} · ${id}">${head}<main>${content}</main>${foot}</section>`).reverse().join('\n')
 fs.writeFileSync(index+'.html',`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${name} · Inés Valdés</title><link rel="stylesheet" href="muestra.css"><body class="ruta${index}">${pages}</body></html>`)
}
const main1=`<div class="deck"><div class="hero"><article>${lead}<h1>Umbral</h1><small>Vivienda colectiva &nbsp; / &nbsp; 04 niveles</small><p>Dos alas de habitaciones miran hacia un patio común. Tres puentes acortan el camino entre ellas.</p>${go('planta0','Examinar plantas')}</article><figure>${img(axon,axAlt)}<figcaption><span class="accent">AX — 01</span><span>Despiece por niveles</span></figcaption></figure></div>
<nav class="toc" aria-label="Documentos de Umbral">${[['galeria','Galería'],['corte','Corte A–A'],['alzado','Alzado']].map(([id,t],i)=>`<a href="#${id}"><span class="index">0${i+1}</span>${t}<span class="arrow">↗</span></a>`).join('')}</nav></div>`
write('01','Expediente',[['inicio',main1],['galeria',`<div class="sheet"><article>${lead}<h2>Galería</h2><p>El recorrido queda bajo el borde de la losa. Frente a las puertas, la sombra se extiende hacia las bancas del patio.</p>${go('corte','Ver corte A–A')}</article><figure>${img(gallery,galleryAlt)}<figcaption>V — 01 &nbsp; / &nbsp; Perspectiva conceptual</figcaption></figure></div>`],...Array.from({length:6},(_,i)=>sheet(i,false))],['inicio','Obra'])
const hero2=`<div class="frame">${img(gallery,galleryAlt)}<article><span class="tag">Obra seleccionada &nbsp; / &nbsp; U — 01</span><h1>Umbral</h1><p>Una residencia estudiantil alrededor de un patio abierto.</p></article><div class="row">${go('patio','Recorrer el patio')}<small>Vista de acceso &nbsp; / &nbsp; Render conceptual</small></div></div>`
const chapters=`<div class="story"><span class="tag">Umbral &nbsp; / &nbsp; Secuencia espacial</span><h2>Dos alturas del patio</h2><div class="chapters"><a href="#patio">${img(gallery,galleryAlt)}<span class="tag">01</span> &nbsp; Desde el suelo ↗</a><a href="#puente">${img(walk,'Galería alta que mira hacia los puentes.')}<span class="tag">02</span> &nbsp; Desde la galería ↗</a></div>${go('seccion','Leer el corte')}</div>`
const scenes=[['patio','Bajo la losa','La primera galería se abre hacia los árboles. Al caminar junto a las columnas, la luz dibuja el límite del patio.',gallery,galleryAlt],['puente','Frente a las puertas','En la segunda planta de habitaciones, la galería deja ver el ala opuesta. Para cruzar, el recorrido gira al fondo.',walk,'Desde la galería alta se ven el patio y los puentes de conexión.'],['seccion','Un vacío de cuatro niveles','Desde abajo, las galerías parecen franjas de sombra. En el corte se entiende qué parte de la losa cubre el recorrido.',slice,cutAlt]]
write('02','Recorrido',[['inicio',hero2],['indice',chapters],...scenes.map(([id,t,desc,file,alt],i)=>[id,`<div class="story"><span class="tag">Umbral &nbsp; / &nbsp; 0${i+1} de 03</span><h2>${t}</h2><p>${desc}</p>${nav([['patio','Patio'],['puente','Galería alta'],['seccion','Corte A–A']],id)}${img(file,alt,'drawing')}${go(i===2?'indice':scenes[i+1][0],i===2?'Volver a la secuencia':i?'Relacionar con el corte':'Subir a la galería')}</div>`])],['indice','Secuencia'])
function lab(n){
 const all=n===-1
 const layers=(all?[0,1,2,3]:[n]).map(i=>`<img alt="Planta ${i} de Umbral" src="medios/n${i}${n===3&&i===3?"abierto":""}.webp" style="--d:${(1.5-i)*6.5}%;--mid:${(i-1.5)*8}%" class="layer l${i}">`).join('')
 return `<div class="lab"><figure class="field"><div class="stack" role="img" aria-label="${all?axAlt:floorNames[n]+'. '+floorTexts[n]}">${layers}</div><span class="index">${all?'AX — 01':'AX — 01 / '+floorNames[n]}</span><figcaption>Maqueta conceptual</figcaption></figure>
 <article><span class="tag">U — 01 &nbsp; / &nbsp; Residencia</span><h1>Umbral</h1><p>${all?'Elige una planta para ver cómo se conectan las dos alas.':floorTexts[n]}</p>
 ${all?'<div class="lens" role="group" aria-label="Disposición del modelo"><label><input id="unir" name="modo" type="radio"><span>Conjunto</span></label><label><input name="modo" type="radio" checked><span>Despiece</span></label></div>':''}
 <nav class="axis" aria-label="Aislar planta">${[3,2,1,0].map(i=>`<a href="#nivel${i}" ${i===n?'aria-current="page"':''}>${floorNames[i]} <span>${i===n?'Aislado':'↗'}</span></a>`).join('')}${all?'':'<a href="#inicio">Todos los niveles <span>↺</span></a>'}</nav>
 ${go(all?'corte':'planta'+n,all?'Consultar corte':'Consultar planta')}</article></div>`
}
write('03','Maqueta',[['inicio',lab(-1)],...[0,1,2,3].map(n=>['nivel'+n,lab(n)]),...Array.from({length:6},(_,i)=>sheet(i,true))],['inicio','Maqueta'])
