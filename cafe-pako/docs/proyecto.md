# Especificación de desarrollo · Café Pako V1

15 de diciembre de 2026 · Ruta `cafe-pako/` · Alcance local y ficticio.

## Encargo

Joe eligió Pako Rojo y una página vertical que combina la terraza panorámica de A con la presentación editorial de B. Una vecina que ya conoce el café quiere consultar la carta y el horario sin recorrer la historia. Quien visita la costa por primera vez quiere ver el patio, reconocer la entrada y entender quién le atenderá. La meta comercial es la visita presencial. La capacidad de encontrar esa información es verificable en la demo. El efecto en visitas reales sigue sin medirse.

**Prueba de producto.** Desde la portada móvil, encontrar el precio de un cortado y el horario del domingo con un atajo por destino. Al llegar a la ubicación, reconocer la fachada por las dos sombrillas. Objetivo propuesto de diez segundos para localizar el horario en una prueba humana.

## Recorrido obligatorio P0

Una ruta `/` en español. Barra fija desde la apertura, scroll vertical nativo y enlaces de fragmento. La localidad se oculta primero al reducir espacio. En móvil quedan Pako, El patio, La carta y Cómo llegar. La barra no debe tapar títulos ni foco. Ordenar enlaces como las secciones. Mantener historial de navegación explícita. El desplazamiento manual solo cambia el indicador activo.

| Destino | Contenido y comportamiento | Evidencia de aceptación |
|---|---|---|
| #inicio | Foto 01, firma roja y «El imperdible de tu rutina». Flechas, contador y gesto horizontal manual. | Entrar en 01/05. Anterior lleva a 05 y siguiente vuelve a 01. No avanzar por tiempo. |
| #pako | «Buenas, soy Pako.» Retrato 03, relato y detalle 09. | Se entiende que trabaja solo y prepara el café. Sin botón redundante para conocer su historia. |
| #patio | «Al fondo, pasando la barra, te espera el Mediterráneo.» Foto 05. | El camino al patio es visible en ambas orientaciones. |
| #carta | Calientes, Fríos y Repostería. [Datos de ejemplo](../datos/carta.json). Mostrar euros con coma decimal y dos cifras. | Calientes inicial. Cambiar la categoría actualiza foto, alt y lista. El foco se conserva y no hay salto de altura. |
| #galeria | «Un día en Café Pako». Tres escenas de clientes, repostería y sobremesa. | Las tres permanecen visibles sin interacción. En móvil, una foto principal y dos en pareja. |
| #llegar | Foto 02, localidad, horario, mapa ilustrativo y aviso de ficción. | «Cómo llegar» lleva aquí. Mapa local sin dirección inventada que remita a un tercero. Texto e imagen bastan si falla el mapa. |
| Pie | «Nos vemos mañana», firma roja grande y vuelta al inicio. | Sin duplicar la cabecera de marca debajo de la portada. |

**Texto de Pako.** «Abro la persiana, pongo un poco de rock y enciendo la cafetera. Aquí trabajo yo solo, así que si me ves detrás de la barra, saluda.»

**Datos provisionales.** Martes a domingo de 8:00 a 15:00. Lunes cerrado. Mostrar «Café Pako es un proyecto ficticio. Imágenes generadas con IA. Horarios y precios de ejemplo». Omitir enlaces a Maps e Instagram mientras falten destinos comprobados y autorización. Sin formularios, pedidos, reservas, cuentas, analítica, contenido remoto ni publicación.

## Estructura técnica propuesta

Sitio estático de una página. HTML semántico, CSS y JavaScript nativos. Construcción local con Node 22 del catálogo. Sin dependencias nuevas. La carta se genera en HTML durante la construcción para funcionar sin red ni peticiones de datos. El cliente mejora controles ya legibles. Nada de persistencia de usuario.

| Archivo futuro | Contrato |
|---|---|
| sitio/index.html | Plantilla con encabezado, enlace de salto, secciones, carta, aviso y pie. |
| sitio/estilos.css | Variables de diseño, retícula, tipografía, foco, recortes y reducción de movimiento. |
| sitio/interacciones.js | Carrusel, pestañas y seguimiento de anclas independientes. Instalar controles solo si se inicializan. |
| sitio/marca/ y sitio/fuentes/ | Firmas SVG, mapa ilustrativo y fuentes locales verificadas. |
| build.mjs | Validar datos, resolver imágenes e insertar precios y categorías en la plantilla. Generar dist/ por lista permitida. Excluir documentos, originales, JSON, reservas y pruebas. |
| server.mjs | Servir solo dist/ en bucle local y comunicar URL al verificador. |
| web.json y pruebas/*.mjs | Adaptador descrito en [aceptación](../pruebas/README.md). |

**Contrato de datos.** Cada categoría tiene un identificador único y una foto existente. Cada producto tiene nombre legible y precio entero positivo en céntimos. Rechazar duplicados, importes inválidos, archivos ausentes y categorías vacías antes de generar una salida. Escapar texto al construir. Leer solo referencias locales del inventario. Cada foto tiene tres variantes crecientes. Elegir una por tamaño y orientación. Las rutas de originales son del archivo de respaldo, nunca del navegador.

## Estados y recuperación

- Sin JavaScript, portada fija 01, navegación real por anclas y las tres listas completas bajo sus encabezados. Ocultar botones inertes.
- Con JavaScript, pestañas con una selección, nombre y panel asociados. Flechas izquierda y derecha cambian de categoría. Inicio y Fin alcanzan los extremos. Tab sale del grupo. En el carrusel los botones conservan foco y anuncian el nuevo índice.
- Si la siguiente foto no carga, mantener la actual, anunciar el problema sin interrumpir y permitir reintento o avance. Si falla la primera, mostrar fondo crema, firma, eslogan oscuro y enlaces operativos. Reservar dimensiones en todas las imágenes.
- Una navegación nueva interrumpe la anterior. Un gesto vertical conserva el desplazamiento de la página. No capturar el zoom. El contenido sigue visible si se desactivan animaciones o fallan las fuentes.
- Demo local con noindex, sin solicitudes externas y con la política de seguridad exigida por [controles del catálogo](../../web/controles.mjs).

## Secuencia de construcción

1. Confirmar recursos de marca, tipografías y mapa. Cotejar el [diseño](creative/DESIGN.md) con Joe antes de implementar.
2. Construir la primera sección funcional de extremo a extremo. Desde la foto 01, abrir la carta, consultar el cortado y llegar al horario con JavaScript desactivado.
3. Completar las secciones editoriales, las imágenes adaptativas y los controles de teclado, tacto y ratón.
4. Añadir transición de galería solo si mejora la exploración sin mover contenido vecino (P1). Cualquier efecto experimental queda fuera de V1.
5. Ejecutar [aceptación](../pruebas/README.md), revisar capturas y registrar límites. Publicación requiere una decisión aparte.
