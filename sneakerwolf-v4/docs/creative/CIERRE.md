**Entrega vigente** · [35 productos con 167 fotos oficiales](SELECCION.md). Se mantienen ocho fichas y se incorporan 27 sustituciones de demostración. Los informes anteriores documentan la selección histórica.

**Actualización vigente** · [Cruce del archivo corregido](COTEJO-SKU.md). 8 productos con 44 fotografías de fabricante y 27 pendientes. Autorización para demo local. Las cifras y decisiones anteriores se conservan como historial.

# Sneakerwolf V4 · Informe final de revisión privada

15 de diciembre de 2026 · Base local d6a36e3. Cambios limitados a V4. La demo está lista para revisión del propietario. El objetivo fotográfico sigue pendiente.

## Experiencia y decisiones

La campaña de Converse Play abre con el par negro, marfil y un detalle de lona. Las proporciones 5/3/4, 3/5/4 y 4/3/5 en doce columnas alternan pares, uso de VEJA y el modelo de Nike en archivo. La vista uniforme oculta los paneles de contexto. En móvil alternan una apertura ancha y parejas de piezas. Se conservan logo, paleta, galería y compra de V4.

Calzado pasa delante de ropa porque concentra las imágenes verificadas. El acceso directo a ropa permanece. Cuatro tarjetas de prendas en portada dan acceso a otras doce. El catálogo separa las fichas sin foto bajo un control desplegable. Las categorías sin imágenes muestran todas sus tarjetas. Se puede ordenar por grupo o globalmente, con archivo al final. En orden global pueden aparecer primero varias prendas económicas sin fotografía. Las fichas históricas siguen sin compra.

Se consultaron [EME Studios](https://emestudios.com/) para favoritos y [Zara México](https://www.zara.com/mx/) para acceso a categorías. Refero no entregó contenido legible. Se preservó la dirección aprobada sin copiar composiciones. Playwright y Chromium se usaron para renderizar y comparar. Caveman guio la comunicación y web-verify la validación. Sin herramientas nuevas ni carga externa de fotografías.

## Ciclo visual y técnico

[Comparador local](../../cierre.html) con 42 capturas a 390, 768 y 1440 px. Incluye portada, calzado, ropa, catálogo, orden y fichas con y sin imagen. [Primera prueba](../validacion/prueba/m.jpg) y [corrección intermedia](../validacion/rev/m.jpg).

- La primera prueba perdió los anchos al bloquearse estilos en línea. Se sustituyeron por clases de banda sin relajar la política de contenido. Se comprueban proporciones y errores de consola.
- La revisión visual independiente de rev4 detectó demasiada altura antes del primer producto y ambigüedad entre los dos VEJA. Se compactaron los filtros y se rotuló la foto de uso en blanco y azul. A 390 px el primer panel pasó de unos 548 a 396 px de altura desde arriba. Ya se ven nombre y precio iniciales.
- La revisión técnica de codigofinalv3 detectó orden global ausente y pérdida de contexto al regresar. Se añadió comparación global en ambas direcciones y restauración de apertura y foco. Pruebas nuevas de retorno desde detalle y compra rápida.
- La primera medición obtuvo LCP cero. Se espera una entrada real del observador, sin sustituir la métrica ni subir el presupuesto.

## Verificación

Desde sneakerwolf-v4 se ejecutaron `node build.mjs` y `node --check sitio/tienda.js`. Desde catalogo-web se ejecutó `npm run verify -- sneakerwolf-v4`. Resultado final correcto con Node 22.12.0 y Chromium 149.0.7827.55. [Resultado](../validacion/cierre/resultado.json), [navegador](../validacion/cierre/browser.json), [recorridos](../validacion/cierre/recorridos.json) y [búsqueda adicional](../validacion/cierre/busqueda.json).

Cinco vistas incluyendo 320 px y móvil sin JS, 27 controles de recorrido, 238 enlaces, CLS máximo 0 y LCP máximo 2440 ms frente al límite de 2500 ms. Margen escaso en el arranque local. Código 65 662 bytes. Sin desbordamiento observado. Sin errores inesperados registrados. Se provocó un fallo de foto para verificar su mensaje alternativo. Se probaron las 35 fichas y se decodificaron los 35 archivos. Compras completas a 390 y 1440, navegación, favoritos, variantes, galería, bolsa, stock, envíos, persistencia, pedidos, reinicio, teclado y movimiento reducido. Búsquedas adicionales de VEJA, Converse, texto sin coincidencias y filtro de 15 playeras en tres anchos. Pruebas de navegador local, sin medición de campo ni certificación de accesibilidad.

## Condiciones pendientes

[Investigación por producto](COBERTURA.md). Siete fichas con fotografía de referencia, 28 pendientes, 16 de ellas prendas. No se recuperaron nuevas imágenes autorizadas. Se requieren referencias exactas, fotos oficiales y derechos de uso. La cobertura parcial impide cerrar la campaña de ropa. La demo conserva stock, precios, envíos y cobros simulados. Sin autorización para publicar las fotos, capturas o portafolio público. Sin despliegue, envío de pedidos ni cambios de integración.
