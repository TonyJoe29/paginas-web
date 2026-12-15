const pares=[
 ["j","diciembre de 2024","Jordan","Jordan 1 Black Patent Gold","Negro, blanco y dorado","3990","Tenis","Corte alto con paneles negros brillantes y un acento dorado.",1],
 ["v","febrero de 2025","VEJA","Campo","Blanco y negro","3290","Tenis","Perfil bajo con la V y el talón en negro.",2],
 ["a","agosto de 2023","Anti Social Social Club","Same But Different","Marfil","1590","Playeras","Gráfico tonal de gran formato sobre fondo claro.",2],
 ["s","agosto de 2023","Yeezy","350 V2 Static","Blanco y gris","5490","Tenis","Trama gris y blanca con una banda lateral translúcida.",2],
 ["e","marzo de 2023","Fear of God","Essentials","Café oscuro","1490","Playeras","Manga corta y firma clara al centro del pecho.",2],
 ["y","agosto de 2023","Yeezy","Slide","Azul","2190","Sandalias","Perfil abierto de líneas redondeadas y suela dentada.",2],
 ["ot","abril de 2023","Off-White","Caravaggio","Blanco","4990","Playeras","Corte de manga corta con flechas ilustradas en la espalda.",2],
 ["ow","julio de 2023","Off-White","Vulcanized","Blanco y negro","7690","Tenis","Perfil bajo con flechas negras y franjas diagonales.",3],
 ["ob","junio de 2023","Off-White","Vulcanized","Negro","7690","Tenis","Base oscura con flechas y franjas en blanco.",2],
 ["lv","junio de 2023","Louis Vuitton","Trainer","Blanco y negro","24900","Tenis","Paneles en contraste y firma en la lengüeta. Fotogramas del video de la tienda.",3],
 ["co","abril de 2023","Converse × Off-White","Caña alta","Blanco y negro","8990","Tenis","Franjas diagonales en la suela y acento naranja.",2],
 ["ve","febrero de 2023","Versace","Greca Logo","Negro","5690","Playeras","Logotipo horizontal en contraste sobre el pecho.",1],
 ["aa","abril de 2023","Axel Arigato","Triple Clean 90","Blanco y naranja","5890","Tenis","Silueta baja con talón naranja y detalles laterales.",1],
 ["ab","abril de 2023","Axel Arigato","Clean 90 Triple Bird","Blanco y rosa","5990","Tenis","Motivo de ave en el costado y talón rosa.",1],
 ["ca","marzo de 2023","Off-White","Caravaggio","Negro","4990","Playeras","Flechas claras en la espalda sobre fondo oscuro.",2],
 ["cl","marzo de 2023","Comme des Garçons × Converse","Play","Marfil","3690","Tenis","Caña alta con el corazón rojo sobre lona clara.",2],
 ["cg","marzo de 2023","Comme des Garçons × Converse","Play","Gris","3690","Tenis","Corazón negro y puntera clara sobre fondo gris.",2],
 ["cn","marzo de 2023","Comme des Garçons × Converse","Play","Negro","3690","Tenis","Corazón rojo sobre fondo negro y cordones claros.",2],
 ["os","marzo de 2023","Off-White","Logo Slides","Negro","3990","Sandalias","Banda negra con firma en blanco y flechas en la plantilla.",2],
 ["ck","febrero de 2023","Calvin Klein","Logo","Beige","890","Playeras","Manga corta y monograma de gran formato.",1],
 ["cm","febrero de 2023","Calvin Klein","Multi Graphic","Negro","990","Playeras","Composición de gráficos blancos sobre negro.",1],
 ["db","febrero de 2023","Dolce & Gabbana","Bikini Logo Print","Negro","7990","Trajes de baño","Conjunto de dos piezas con bandas de letras en contraste.",1],
 ["jr","abril de 2023","Jordan","Air Jordan 1 Gym Red","Negro, blanco y rojo","4290","Tenis","Paneles oscuros con acentos rojos en la caña.",1],
 ["ft","junio de 2023","Fear of God","Essentials Private Collection","Negro","1890","Playeras","Diseño holgado con gráfico oscuro sobre negro.",2],
 ["as","abril de 2023","Anti Social Social Club","Gráfico floral","Gris y rosa","1690","Playeras","Flores y letras rosas sobre un fondo jaspeado.",2],
 ["vb","marzo de 2023","VEJA","Campo","Blanco y azul","3290","Tenis","Costado blanco con V azul y suela crema.",2],
 ["sp","marzo de 2023","Supreme","Flags","Rojo y negro","2590","Playeras","Manga larga con franjas horizontales y gráfico en el pecho.",1],
 ["fe","septiembre de 2023","Ferragamo","Aretes Gancini","Dorado","0","Accesorios","Par de aretes con la silueta Gancini.",1],
 ["ax","agosto de 2023","Armani Exchange","Graphic Logo","Negro","0","Playeras","Monograma grande en blanco sobre negro.",1],
 ["np","julio de 2023","Nike","Dunk Low Panda","Blanco y negro","0","Tenis","Silueta baja con paneles en contraste.",2],
 ["su","mayo de 2023","Supreme","Body Snatchers","Rosa","0","Playeras","Gráfico rojo de gran formato. Colección de 2023.",2],
 ["od","mayo de 2023","Off-White","Wave Diag","Negro","0","Playeras","Estampado diagonal en tonos oscuros.",1],
 ["ao","mayo de 2023","Anti Social Social Club","Omikase","Negro","0","Playeras","Letras rojas y gráfico central en contraste.",1],
 ["ap","abril de 2023","AAPE by A Bathing Ape","Playera gráfica","Blanco","0","Playeras","Gráfico multicolor sobre fondo blanco.",2],
 ["rt","mayo de 2023","Nike SB","Dunk Low × Run the Jewels","Azul y rosa","0","Tenis","Ficha del par azul de caña baja. La publicación también muestra otro par y da información contradictoria de existencias.",2]
].map(([id,fecha,marca,nombre,color,mxn,categoria,descripcion,vistas])=>{
 const ropa=['Playeras','Trajes de baño'].includes(categoria)
 const tallas=+mxn?(ropa?['S','M','L','XL']:['24','25','26','27','28']):[]
 return {id,fecha,marca,nombre,color,precio:+mxn*100,categoria,descripcion,vistas,tallas,archivo:!+mxn}
})
const categorias=[...new Set(pares.map(p=>p.categoria))]
const tallas=[...new Set(pares.flatMap(p=>p.tallas))]
const indice=Object.fromEntries(pares.flatMap(p=>p.tallas.map(t=>[p.id+t,{sku:p.id+t,p,t,precio:p.precio,unidades:t===({j:"26",v:"28",y:"24"}[p.id])?0:2}])))
