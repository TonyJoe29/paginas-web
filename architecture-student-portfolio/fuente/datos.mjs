export const projects=[
 {key:'umbral',title:'Umbral',type:'Residencia estudiantil',bounds:[28,21,13.4],base:3.35,levels:['Planta baja','Nivel 01','Nivel 02','Nivel 03'],split:3.1,
 intro:'Dos alas de habitaciones, un patio y tres puentes. Aísla una planta para seguir el recorrido entre las galerías.',
 concept:'Del patio a la habitación',text:'La entrada deja ver el fondo del patio. Los talleres y las mesas comunes ocupan la planta baja. Arriba, las habitaciones repiten una crujía de 3,35 m. Las puertas miran hacia dentro y los filtros de madera matizan la luz exterior.',
 notes:['Las mesas compartidas abren hacia el patio. Dos escaleras al fondo enlazan las galerías.','Primer puente. Seis módulos por ala se abren hacia la circulación común.','Se repite la planta residencial. Los filtros alternan su posición entre crujías.','Último nivel habitable. La cubierta protege el recorrido de las dos galerías.'],
 dims:['Alas','10 + 8 + 10 m','Ejes longitudinales','6 × 3,35 m','Entrepisos','3,35 m'],axis:1.5, span:39,
 views:[['Patio',[-3.25,1.65,10.9],[0,5,-5]],['Galería alta',[5.18,8.3,8.7],[.5,7.8,-4],2]]},
 {key:'casa-patio',title:'Casa Patio',type:'Vivienda unifamiliar',bounds:[16,14,3.44],base:3.44,levels:['Planta baja'],split:3.5,
 intro:'Una casa de una planta que mira hacia dentro. Retira la cubierta para distinguir el ámbito privado del común.',
 concept:'Una vuelta alrededor del árbol',text:'Un filtro de listones interrumpe la vista desde la calle. A la izquierda, dos habitaciones dan al jardín. A la derecha, cocina y estancia se abren al mismo vacío. La arcilla cierra el perímetro, la madera filtra el acceso y el vidrio permite mirar de un lado al otro.',
 notes:['Un patio de 6 × 6 m ordena dos franjas laterales de 5 m. La entrada se desplaza hacia la estancia.'],
 dims:['Patio','6 × 6 m','Alas','5 m','Altura libre','3,20 m'],axis:.8,span:24,
 views:[['Acceso',[9,3.3,17],[0,1.6,3]],['Estancia',[6.8,1.48,2.8],[-1.5,1.6,-1.1]]]},
 {key:'interseccion',title:'Intersección',type:'Centro cultural y biblioteca',bounds:[28,18,9.04],base:4.2,levels:['Planta baja','Nivel 01'],split:4.7,
 intro:'Una sala de doble altura entre dos salas de lectura. Sigue las escaleras hasta la pasarela del fondo.',
 concept:'Cruzar sin interrumpir la lectura',text:'Dos cuerpos de ocho metros de ancho dejan un vacío central de doce. En planta baja, el graderío orienta la reunión hacia el fondo. Los lectores suben por los bordes y cruzan arriba. Las lamas de fachada y las franjas superiores ensayan dos entradas de luz.',
 notes:['El espacio colectivo se abre entre las escaleras. Mesas y estantes ocupan las bandas laterales.','Una pasarela de 2,70 m de fondo enlaza las dos salas de lectura y deja libre la doble altura.'],
 dims:['Nave central','12 m','Pasarela','2,70 m','Entrepisos','4,20 m'],axis:1.1,span:38,
 views:[['Sala común',[1.2,1.64,8.45],[0,4,-6]],['Lectura',[7.1,5.8,7.7],[10,5.6,-3],1]]},
 {key:'horizonte',title:'Horizonte',type:'Pabellón costero',bounds:[26,12,4.6],base:4.6,levels:['Plataforma'],split:2.6,
 intro:'Ocho pórticos marcan un paseo paralelo a la costa. Separa la cubierta para leer la trama de sombra.',
 concept:'De una línea a una franja de sombra',text:'Primero se traza un recorrido longitudinal. Después se repite un pórtico cada tres metros y se prolongan las lamas para variar el borde de sombra. Dos bancos dejan libre el paso central. La escalinata indica la orientación hipotética hacia el mar.',
 notes:['Dos filas de soportes separadas 6 m. La modulación mantiene libre el paso entre bancos.'],
 dims:['Entre ejes','7 × 3 m','Lamas','92 piezas','Paso de lama','0,25 m'],axis:.8,span:35,
 views:[['Borde exterior',[15,3,14],[2,2,0]],['Bajo las lamas',[-11.4,1.5,2.2],[8,2.4,-2.3]]]}
]
export const route=i=>i?projects[i].key+'.html':'index.html'
export const fmt=n=>n.toFixed(2).replace('.',',')
export const code=i=>'0'+(i+1)
