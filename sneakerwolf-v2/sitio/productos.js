'use strict'
const tipos=['Tenis','Playeras','Sudaderas','Chamarras','Pantalones','Shorts','Accesorios']
const fichas=[
 ['Brisa',0,'Negro',2150,'Malla de trama abierta, tiradores en el talón y la lengüeta y suela acanalada. Cambia el color para ver el contraste lateral.'],
 ['Samba',0,'Negro',2390,'Perfil bajo con tres franjas claras, refuerzo en la punta y suela oscura.','adidas','a11'],
 ['Air Jordan 4',0,'Blanco',4290,'Volumen en el talón, paneles de malla y acentos verde suave en la suela.','Jordan','h1'],
 ['Air Force 1',0,'Blanco',2690,'Blanco de punta a talón. Suela de borde alto y costuras a tono.','Nike','c5'],
 ['Cortez',0,'Blanco',1990,'Punta redonda y perfil fino. El costado negro contrasta con la base blanca.','Nike','d1'],
 ['Playera Índigo',1,'Azul',690,'Acabado lavado y manga ancha. El corte cuadrado cae justo sobre la cintura.'],
 ['Playera Sol',1,'Crema',750,'Cuello redondo, hombros caídos y un sol rojo a la altura del pecho.'],
 ['Playera Corriente',1,'Negro',820,'Gráfico ondulado en crudo sobre fondo carbón. Corte amplio de manga corta.'],
 ['Playera Costa',1,'Café',790,'Franjas anchas color crema y cacao. Cuello a contraste y caída recta.'],
 ['Sudadera Niebla',2,'Gris',1290,'Capucha amplia, puños ajustados y bolsillo frontal tipo canguro.'],
 ['Sudadera Manglar',2,'Verde',1490,'Cierre al frente y dos bolsillos. El verde profundo combina con mezclilla clara.'],
 ['Sudadera Jamaica',2,'Vino',1190,'Cuello redondo y hombro relajado. Puños y bajo acanalados.'],
 ['Chamarra Cancha',3,'Azul',1690,'Corte deportivo, cuello alto y paneles color hueso desde el hombro hasta el puño.'],
 ['Mezclilla Pacífico',4,'Azul',1590,'Mezclilla de lavado claro y pierna ancha. El bajo amplio deja ver la punta de los tenis.'],
 ['Cargo Taller',4,'Negro',1690,'Bolsillos laterales de parche y pierna recta. Para llevar con una playera corta.'],
 ['Bermuda Arena',5,'Beige',980,'Corte recto, trabillas para cinturón y largo a la rodilla.'],
 ['Short Rebote',5,'Azul',850,'Malla azul marino, cintura elástica y ribete blanco curvo en el bajo.'],
 ['Gorra Puerto',6,'Azul',580,'Visera curva, costuras claras y acabado de mezclilla lavada.'],
 ['Gorro Barro',6,'Naranja',490,'Tejido acanalado con vuelta ancha en tono terracota.'],
 ['Bolsa Solar',6,'Crema',590,'Bolsa plana de asas largas con gráfico azul al frente.'],
 ['Bandolera Centro',6,'Negro',790,'Correa regulable y bolsillo frontal con cierre para llevar lo esencial.']
]
const catalogo=fichas.map(([nombre,tipo,color,precio,detalle,marca='Rotación local',foto],id)=>{
 const tallas=tipo===0?['24','25','26','27','28','29']:tipo===6?['Única']:['CH','M','G','EG']
 const colores=id===0?['Negro','Azul','Rosa']:[color]
 const variantes=colores.flatMap((tono,c)=>tallas.map((talla,t)=>({
  sku:`p${id}-${c}-${t}`,id,c,tono,talla,precio:precio*100,
  unidades:id===20||tallas.length>1&&t===(id+c+1)%tallas.length?0:t===0?2:3
 })))
 return {id,nombre,tipo,categoria:tipos[tipo],marca,foto,detalle,tallas,colores,variantes,precio:precio*100}
})
const indice=Object.fromEntries(catalogo.flatMap(p=>p.variantes.map(v=>[v.sku,v])))
const colecciones={'Cancha':[12,6,17,13,0,16],'Novedades':[12,0,6,13,7,2,19,8],'De tarde':[1,5,15,17,19,8],'De noche':[4,7,14,10,18,3]}
const acabados=['calle','noche','playa']
const pesos=n=>'$'+(n/100).toLocaleString('es-MX')+' MXN'
const normal=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()

