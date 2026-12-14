import {mkdirSync,readFileSync,writeFileSync,copyFileSync,readdirSync} from 'node:fs'
import {cronicas} from './contenido.mjs'
const json=file=>JSON.parse(readFileSync(file))
const fuentes=json('fuentes.json'), fotos=json('docs/creative/v2/inventario.json')
const [fiesta,centro,musica,mesa,deporte]=cronicas
const partes=Object.fromEntries(cronicas.flatMap(c=>c.partes).map(row=>[row[0],row]))
const planes=[
 ['La plaza y el teatro','Arquitectura y música','04',[['centro#catedral','Catedral','Compara sus torres con las líneas de los balcones del Centro.'],['centro#machado','Plazuela Machado','Busca la sombra del quiosco y mira hacia las fachadas.'],['musica#teatro','Teatro Ángela Peralta','Identifica la fachada del teatro. Descubre también la música de El Recodo.']],5],
 ['Del mar a la mesa','Oficios y cocina','24',[['orilla#pesca','Playa Norte','Observa el trabajo de las embarcaciones desde el paseo.'],['orilla#mercado','Mercado Pino Suárez','Pregunta qué producto está en temporada.'],['orilla#aguachile','Cocina del Malecón','Compara las preparaciones de ceviche y aguachile.']],29],
 ['La vida frente al agua','Costa y naturaleza','61',[['orilla#acuario','Gran Acuario','Elige un hábitat del Mar de Cortés.'],['costa#paseo','Malecón','Busca el encuentro entre las huellas y el pavimento.'],['deporte#faro','El Crestón','Reconoce el Faro. Confirma las condiciones antes de subir.']],8],
 ['El puerto en fiesta','Historia y tradición','03',[['historia#puerto','El puerto comercial','Descubre el papel de los barcos en el crecimiento del puerto.'],['fiestas#memoria','Olas Altas','Conoce la historia que recuerda el Combate Naval.'],['fiestas#archivo','Carnaval','Separa el archivo del programa de tu visita.']],27],
 ['Un día de afición','Deporte y litoral','27',[['deporte#correr','Playa Brujas','Mira el surf desde tierra.'],['deporte#futbol','Fútbol','Reconoce la cancha de la crónica de 2025.'],['deporte#venados','Teodoro Mariscal','Consulta si Venados juega en casa antes de ir.']],28]
]
const alt={
 '01':'Personas sentadas frente a la bahía y la curva de Olas Altas','04':'Arcos azules y fachadas color durazno en una esquina del Centro','03':'Grupo con tocados junto al muro antes del desfile','08':'Panorámica del puerto y la ciudad desde el Faro','11':'Quiosco, bancas y palomas bajo los árboles de la Machado','14':'Un clavadista en el aire frente a la roca y el mar','15':'Embarcaciones y muelles en la bocana del puerto','20':'Músicos con instrumentos de viento a bordo de un barco','24':'El pesquero Dona Delfina deja una estela en el agua','27':'El diamante y las gradas del Teodoro Mariscal desde arriba','36':'Entrada rotulada del Mercado Pino Suárez','50':'Aguachile contemporáneo servido en un plato blanco','61':'Huellas sobre la arena junto al dibujo del pavimento','62':'Personas de espaldas al borde del Malecón'
}
const meta=i=>fotos.find(x=>x.id==='P'+i)
const arrow='<span aria-hidden="true">↗</span>'
const a=(href,t,cls='')=>'<a class="'+cls+'" href="'+href+'">'+t+'</a>'
const go=(url,t)=>a(url,t+arrow,'accion')
const ext=n=>a(fuentes[n][2],fuentes[n][0]+' ↗','externo')
const label=t=>'<div class="rotulo">'+t+'</div>'
const intro=(k,t,p)=>label(k)+'<h1>'+t+'</h1><p>'+p+'</p>'
const url=r=>r.replace(/^([^#]+)/,'$1.html')
const photo=(i,variant='s',caption=true)=>{
 const f=meta(i), [w,h]=f.px, base='medios/P'+i+'-'
 const src=variant==='hero'?'m':variant
 const opts=variant==='hero'?' fetchpriority="high" srcset="'+base+'m.webp 960w, '+base+'l.webp '+Math.min(w,1600)+'w" sizes="(max-width: 700px) 92vw, 76vw"':' loading="lazy"'
 const mobile=variant==='hero'?'<source media="(max-width:700px)" srcset="'+base+'m.webp">':''
 return '<figure class="pic p'+i+'"><picture>'+mobile+'<img width="'+w+'" height="'+h+'" src="'+base+src+'.webp"'+opts+' alt="'+(alt[i]||f.observacion)+'"></picture>'+(caption?'<figcaption>'+a('fuentes.html#P'+i,f.tema+' · Archivo '+f.fecha.slice(-4))+'</figcaption>':'')+'</figure>'
}
const marca='<svg viewBox="0 0 42 26" width="39" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M1 15Q8 6 19 13T41 9M1 22Q8 13 19 20T41 16M14 8a8 8 0 0 1 15 2"/></svg>Mazatlán'
const temas=[
 ['costa','Costa y Malecón','61'],['centro','Centro Histórico','04'],['historia','Historia del puerto','08'],['fiestas','Carnaval y tradiciones','03'],['musica','Banda y voces','20'],['deporte','Deporte y litoral','27'],['orilla','Pesca y cocina','24']
]
mkdirSync('dist/medios',{recursive:true})
for(const f of readdirSync('medios'))copyFileSync('medios/'+f,'dist/medios/'+f)
copyFileSync('estilo.css','dist/estilo.css')
function page(id,title,html){
 const nav=temas.map(([key,t])=>'<a href="'+key+'.html"'+(id===key?' aria-current="page"':'')+'>'+t+'</a>').join('')
 const head='<header>'+a('index.html',marca,'marca')+'<nav aria-label="Principal">'+a('#cronicas','Explorar ↓')+a('centro.html#machado','La Machado')+a('paseos.html','Paseos'+arrow,'plan')+'</nav></header>'
 const foot='<footer><div>'+a('index.html',marca,'marca')+'<p>Guía independiente de Mazatlán, Sinaloa.<br>Demostración local sin afiliación oficial.</p></div>'+a('fuentes.html','Fuentes y fotografías')+a('#arriba','Volver arriba ↑')+'</footer>'
 writeFileSync('dist/'+id+'.html','<!doctype html><html lang="es-MX"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src \'self\'; form-action \'none\'; connect-src \'none\'; object-src \'none\'; base-uri \'none\'"><title>'+title+' · Mazatlán</title><link rel="stylesheet" href="estilo.css"></head><body id="arriba" class="'+id+'">'+a('#contenido','Saltar al contenido','salto')+head+'<main tabindex="-1" id="contenido">'+html+'</main><nav id="cronicas" aria-label="Todos los temas" tabindex="-1">'+label('Explorar Mazatlán')+nav+'</nav>'+foot+'</body></html>')
}
const choice=(dest,t)=>a(dest,t+'<span aria-hidden="true">→</span>','eleccion')
const vista=(id,t,f)=>a(id+'.html',photo(f,'s',false)+'<span>'+t+arrow+'</span>','vista')
const cover=(i,copy,cls='')=>'<section class="portada '+cls+'"><div>'+copy+'</div>'+photo(i,'hero')+'</section>'
const next=n=>'<aside>'+label('Para tu visita · Paseo '+n)+'<h2>'+planes[n-1][0]+'</h2>'+go('paseos.html#paseo-'+n,'Ver las tres paradas')+'</aside>'
const notas=refs=>'<div class="notas">'+refs.map(n=>a('fuentes.html#f'+n,'Fuente '+n)).join('')+a('#indice','Índice ↑')+'</div>'
const chapter=(id,pic='',more='')=>{
 const [,short,k,t,ps,refs]=partes[id]
 return '<section tabindex="-1" class="cap" id="'+id+'">'+(pic?photo(pic):'')+'<div>'+label(k)+'<h2>'+t+'</h2>'+ps.map(s=>'<p>'+s+'</p>').join('')+more+notas(refs)+'</div></section>'
}
const index=ids=>'<nav id="indice" tabindex="-1" aria-label="En esta página">'+ids.map((id,i)=>a('#'+id,'0'+(i+1)+'　'+partes[id][1])).join('')+'</nav>'
const antiguo=['defensa','memoria','archivo','malecon'].map(id=>'<a class="anterior" id="'+id+'" href="fiestas.html#'+id+'">Abrir en Carnaval · '+partes[id][1]+' →</a>').join('')
page('index','¿Mar o plaza?',cover('01',intro('Mazatlán　 /　 Sinaloa','¿Mar <em>o plaza?</em>','La bahía de Olas Altas dibuja una curva. Tú eliges si seguir el agua o doblar hacia las calles del Centro.')+'<div class="opciones">'+choice('costa.html','Seguir junto al agua')+choice('centro.html','Descubrir el Centro')+'</div>')+
 '<section class="descubre" id="indice">'+label('A la vuelta del mar')+'<h2>Otra forma de <em>conocer el puerto</em></h2><div class="trio">'+[3,4,6].map(i=>vista(...temas[i])).join('')+'</div></section>'+
 '<div class="sigue">'+antiguo+choice('historia.html','La historia del puerto')+choice('deporte.html','Del estadio a la playa')+choice('fiestas.html#archivo','Carnaval · Archivo 2026')+'</div>'+next(1))
page('centro','Centro Histórico',cover('04',intro('Paseo por el Centro','La esquina <em>azul</em>','La hilera de arcos dobla con la calle y continúa por la otra fachada. En la Machado, prueba a mirar los edificios desde la sombra.')+go('#machado','Conocer la Machado')+'<details><summary>¿Qué pasó en 2001?</summary><p>Se declaró la Zona de Monumentos Históricos. '+ext(2)+'</p></details>','invertida')+
 index(['machado','fachadas','callejoneada','puerto'])+chapter('machado','11',go('paseos.html#paseo-1','Preparar mi visita')+ext(5))+
 '<div class="pareja" id="catedral">'+photo('135')+photo('173')+'</div>'+chapter('fachadas')+chapter('callejoneada')+chapter('puerto','15',go('historia.html','Leer la historia del puerto'))+next(1))
page('costa','Malecón y Olas Altas',cover('61',intro('Olas Altas　 /　 Malecón','A ras <em>de arena</em>','La arena guarda las pisadas. Unos pasos más allá, el pavimento dibuja sus propias curvas. Mira dónde se encuentran las dos líneas.')+go('#paseo','Mirar desde el paseo'),'invertida')+
 '<section class="cap" id="paseo">'+photo('62','m')+'<div>'+label('La tarde en el Malecón')+'<h2>Un lugar para quedarse</h2><p>Detente junto al pretil de Olas Altas. Mira cómo las fachadas siguen el borde del agua. Al caer la tarde, busca las siluetas de las islas frente al puerto.</p>'+go('deporte.html#faro','Reconocer el Faro')+ext(21)+'</div></section><div class="sigue">'+choice('orilla.html#pesca','Playa Norte y su embarcadero')+choice('orilla.html#acuario','Visitar el Gran Acuario')+choice('fiestas.html#memoria','El Combate Naval')+'</div>'+next(3))
page('historia','Historia del puerto',cover('08',intro('Historia　 /　 Vista desde el Faro','Una ciudad <em>de puerto</em>','Desde el Crestón se ven dos orillas. Sigue la historia de Mazatlán entre el agua abierta y los muelles.')+go('#puerto','Recorrer las épocas'),'panorama')+
 index(['puerto','defensa','memoria','fachadas'])+'<div class="tiempo">'+chapter('puerto','15')+chapter('defensa')+chapter('memoria')+chapter('fachadas','04')+'</div>'+next(4))
page('fiestas','Carnaval Internacional de Mazatlán',cover('03',intro('Carnaval Internacional de Mazatlán','Antes del <em>desfile</em>','Todavía hay sitio junto al muro. Los tocados ya están puestos. En Olas Altas, otra parte de la fiesta sucede mirando al mar.')+go('#memoria','Descubrir el Combate Naval')+ext(27),'panorama')+
 index(['memoria','defensa','archivo','malecon'])+chapter('memoria','89')+chapter('defensa')+chapter('archivo','',ext(27))+chapter('malecon','61')+next(4))
page('musica','Banda sinaloense y canto',cover('20',intro('Banda sinaloense　 /　 Guía de escucha','La banda <em>y la voz</em>','En la cubierta, el metal de los instrumentos recoge la luz del mar. Los músicos de esta foto no están identificados como integrantes de El Recodo.')+go('#tambora','Seguir el compás'),'invertida')+
 index(['tambora','recodo','pedro'])+chapter('tambora')+'<div class="voces">'+chapter('recodo')+chapter('pedro')+'</div><section id="teatro" tabindex="-1" class="cap">'+photo('173')+'<div><h2>Otra voz de la plaza</h2><p>El teatro de la Machado lleva el nombre de la soprano Ángela Peralta.</p>'+go('centro.html#machado','Conocer la Machado')+'</div></section>'+next(1))
page('deporte','Deporte y litoral',cover('27',intro('Venados de Mazatlán　 /　 Béisbol','La grada <em>y la ola</em>','Desde arriba, el diamante encaja entre las calles. Dentro del estadio, el juego también se vive en la tribuna.')+go('#venados','Ir al béisbol')+ext(28))+
 index(['venados','futbol','correr','faro'])+chapter('venados','',ext(28))+chapter('futbol','101')+'<div class="cambio">'+label('Del estadio al Pacífico')+'<h2>De cara al mar</h2></div>'+chapter('correr','14')+chapter('faro','76',ext(7))+next(5))
page('orilla','Pesca, mercado y cocina',cover('24',intro('Pesca　 /　 Vida cotidiana','De la orilla <em>a la mesa</em>','Un barco deja una línea blanca en el agua. En tierra, la conversación sobre el pescado continúa en el mercado y en la mesa.')+go('#pesca','Empezar en Playa Norte'),'invertida')+
 index(['pesca','mercado','aguachile','acuario'])+chapter('pesca')+chapter('mercado','36')+chapter('aguachile','50')+next(2)+chapter('acuario','103',ext(8))+next(3))

page('paseos','Planear la visita','<section class="guia">'+intro('Planear la visita','Elige <em>tu paseo</em>','Cinco maneras de mirar Mazatlán. Son asociaciones temáticas. Confirma accesos y traslados antes de salir.')+'<div id="indice" tabindex="-1">'+planes.map(([t],i)=>'<a class="eleccion" id="opcion-'+(i+1)+'" href="#paseo-'+(i+1)+'">0'+(i+1)+'　'+t+arrow+'</a>').join('')+'</div></section>'+
 planes.map(([t,k,f,steps,ref],i)=>'<section class="cap itinerario" id="paseo-'+(i+1)+'" tabindex="-1"><div>'+label('0'+(i+1)+'　 /　 '+k)+'<h2>'+t+'</h2><ol>'+steps.map(([path,name,note])=>'<li>'+a(url(path),name+' →')+'<p>'+note+'</p></li>').join('')+'</ol>'+ext(ref)+a('#indice','Cambiar de paseo ↑','externo')+'</div>'+photo(f)+'</section>').join(''))
page('fuentes','Fuentes y fotografías','<section class="guia">'+intro('Edición independiente　 /　 Diciembre de 2026','Fuentes <em>y fotografías</em>','Las fechas de archivo describen los documentos. Para una visita, comprueba la información vigente con el organizador.')+go('#fotos','Ir a los créditos')+'</section><div class="registro">'+Object.entries(fuentes).map(([id,[org,t,href]])=>'<section id="f'+id+'">'+label('Fuente '+id+' · '+org)+a(href,t+' ↗')+'</section>').join('')+'</div><section class="guia" id="fotos"><h2>Archivo fotográfico</h2><p>Wikimedia Commons. Conversión a WebP, reducción y encuadre. Cada adaptación conserva la licencia indicada junto a su autor. Las fechas corresponden a las fichas de origen.</p></section><div class="registro">'+fotos.map(f=>'<section id="'+f.id+'">'+label(f.tema+' · '+f.fecha)+a(f.ficha,f.autor+' ↗')+'<p>'+f.titulo+'</p>'+'　'+a(f.urlLicencia,f.licencia)+'</section>').join('')+'</div>')
