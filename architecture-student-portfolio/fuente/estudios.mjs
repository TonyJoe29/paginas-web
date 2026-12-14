import {drawing} from './planos.mjs'
import fs from 'node:fs'
export function studies(index,out){
 if(index===0){
  // Extraer una crujía de la propia planta, sin redibujar el mobiliario.
  const plan=drawing(0,'p1').split('<g font-family')[0].replace(/viewBox="[^"]+"/,'viewBox="3.45 2.5 11.1 5.65"').replace('x="-19" y="-18.5" width="100%" height="100%"','x="3.45" y="2.5" width="11.1" height="5.65"')
  out('modulo.svg',plan+'<rect x="3.45" y="2.5" width="11.1" height=".75" fill="#171a1d"/><rect x="3.45" y="6.82" width="11.1" height="1.33" fill="#171a1d"/><path stroke="#efa583" stroke-width=".015" d="M4 7.25H14M4 7v.5M6.25 7v.5M12.6 7v.5M14 7v.5"/><g fill="#ffc19c" font-family="monospace" font-size=".26" text-anchor="middle"><text x="5.12" y="7.8">2,25</text><text x="9.43" y="7.8">6,35</text><text x="13.3" y="7.8">1,40</text></g></svg>')
  return '<section class="detail"><div><span class="key">U · 01 / Planta tipo</span><h3>La crujía habitada</h3><p>Del borde del forjado al eje de acceso hay 2,25 m. Otros 6,35 m separan el acceso de la ventana. La última franja de 1,40 m recibe el filtro exterior. Son distancias entre referencias del modelo, no anchos libres.</p></div><img src="modulo.svg" alt="Detalle de la habitación con armario, cama y escritorio. Cadena transversal de diez metros." loading="lazy"></section>'
 }
 if(index===1){
  for(const [j,map] of [0,3,6].entries())fs.writeFileSync('dist/materia'+j+'.webp',Buffer.from(JSON.parse(fs.readFileSync('fuente/texturas.json'))[map].split(',')[1],'base64'))
  return '<section class="material"><h3>Del suelo al dintel</h3><div>'+['Concreto · pavimento','Madera · filtro','Cimbra · textura de referencia'].map((t,j)=>'<figure><img loading="lazy" src="materia'+j+'.webp" alt=""><figcaption>'+t+'</figcaption></figure>').join('')+'</div></section>'
 }
 if(index===2){
  const plan=drawing(2,'p1').replace('</svg>','<path d="M-7.05 6V-5.85H7.05V6" stroke="#eb956d" stroke-width=".33" fill="none"/><g fill="#ffdec6"><circle cx="-7.05" cy="6" r=".46"/><circle cx="7.05" cy="6" r=".46"/></g></svg>')
  out('circuito.svg',plan)
  return '<section class="detail"><div><span class="key">I · 01 / Circulación</span><h3>Dos salas, un cruce</h3><p>La planta alta se organiza en U. El trazo conecta las mesas de las dos salas por la pasarela y deja el espacio central libre sobre el graderío.</p></div><img loading="lazy" src="circuito.svg" alt="Trayecto entre las franjas de lectura por el puente al fondo"></section>'
 }
 // Esquema del pórtico, ancho y altura según la misma geometría.
 return '<section class="detail"><div><span class="key">H · 01 / Estructura conceptual</span><h3>De pórtico a pérgola</h3><p>Los soportes a seis metros entre ejes reciben vigas transversales de 10,60 m. Sobre ellas, cinco líneas longitudinales sostienen las lamas. La sección expresa la intención formal sin validar cargas ni uniones.</p></div><svg viewBox="-7 -6 14 7.6" role="img" aria-label="Pórtico de seis metros entre ejes con voladizos de dos metros treinta por lado"><path d="M-6 0H6M-3 0V-3.72M3 0V-3.72" stroke="#eee9dd" stroke-width=".27"/><path d="M-5.3 -3.92H5.3M-5 -4.44H5" stroke="#bf795d" stroke-width=".31"/><path d="M-5.3 -5.1H5.3M-5.3 -5.3v.4M5.3 -5.3v.4M-3 .6H3M-3 .4v.4M3 .4v.4" stroke="#ecede9" stroke-width=".03"/><g font-size=".42" text-anchor="middle" font-family="monospace" fill="#e6a182"><text y="-5.42">10,60 m</text><text y="1.18">6,00 m</text></g></svg></section>'
}
