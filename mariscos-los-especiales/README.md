# Mariscos Los Especiales · piloto comercial 08

Demostración independiente de carta y visita para Playa Sur, Mazatlán. Sin publicación, pedidos, pagos, reservas, cuentas ni medición externa. Fecha local 13 de diciembre de 2026.

[Decisiones y fuentes](docs/decisiones.md) · [Informe y checkpoint](docs/checkpoint.md) · [Propuesta y salida](docs/entrega.md) · [Vista móvil](docs/evidencia/390.png) · [Escritorio](docs/evidencia/1440.png)

## Especificación y uso

Desde esta carpeta con Node 22 o superior, ejecutar `node build.mjs` y `node server.mjs`. Abrir la URL de loopback indicada. Ctrl+C detiene el proceso. El servidor sirve solo los cinco archivos de dist por GET. Reconstruir y reiniciar después de editar. Desde la raíz Git, ejecutar `npm test` y `npm run verify -- mariscos-los-especiales` con Playwright y Chromium disponibles según web/README.md.

Aceptar si desde 320 px se puede llegar a aguachiles, comparar tamaños del ceviche, buscar con y sin acentos, recuperar una consulta vacía y consultar cierre, teléfono y ruta. Sin JS deben quedar carta e índice. No enviar búsquedas ni cargar recursos externos. Las llamadas y Maps son enlaces reales activados solo por la persona visitante.

## Mantenimiento

[src/carta.json](src/carta.json) organiza categoría → plato → detalle y mxn. Cada clave de mxn identifica una presentación. Precio significa que no se documentó tamaño. Usar enteros positivos o null para consultar. Detalle vacío indica falta de información adicional verificada. No inferir ausencia de ingredientes. Para otra categoría actualizar también order en build.mjs, conservar anclas y revisar pruebas. Ajustar los conteos solo contra una nueva fuente aprobada. Revisar horario y teléfono en src/index.html y destinos esperados en pruebas. No integrar copias de la carta de terceros ni datos de visitantes.

Consulta la licencia de Anton en [docs/OFL.txt](docs/OFL.txt). Mantenerla junto al archivo tipográfico en toda redistribución.
