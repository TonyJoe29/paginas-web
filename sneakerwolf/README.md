# Sneakerwolf · Del par al conjunto

Sitio en español, solo para uso local. Diseño aprobado SW-P2 con base 03 y acento de 02. [Decisiones](docs/creative/DESIGN.md) · [Control de activos](docs/creative/ACTIVOS.md) · [Informe](docs/creative/PROJECT_INTELLIGENCE_REPORT.md) · [Estado](docs/checkpoint.md).

## Abrir el sitio

Con Node 22.12 desde esta carpeta, `node build.mjs` copia la fuente de sitio a dist. `node server.mjs` sirve únicamente dist en [127.0.0.1:8160](http://127.0.0.1:8160/). Detener con Ctrl+C si se inició en consola. No hay instalación, base de datos, cuentas, rastreo o formularios remotos. El lector de geometría necesita HTTP local y WebGL 2. Para revisar cambios en imágenes, recargar sin caché. Los prototipos se conservan aparte en prototipos y no se distribuyen con dist.

## Recorrido

1. En Tenis, prueba las seis vistas. Activa 3D, arrastra o usa flechas, amplía y pulsa Inicio para recuperar la vista elegida. Si falta WebGL, las vistas siguen disponibles. La imagen ampliada puede recortar el objeto a propósito.
2. En Ver detalles mueve la división de suela y agujetas. En Ropa busca el acento del bolsillo. Archivo filtra referencias y abre cada ficha. Las fechas son históricas.
3. Abre una consulta desde la ficha. La pregunta se puede cambiar. Dejarla vacía muestra el error. Preparar el borrador no lo transmite ni almacena. El pie identifica la cuenta y la dirección anunciada con su límite de vigencia.

## Mantenimiento y verificación

El contenido está en sitio/index.html, la composición en sitio/forma.css y la alternativa sin JavaScript en sitio/estatico.css. El estado y el historial se gestionan en sitio/estudio.js. El visor en sitio/motor.js usa una textura RGB de atributos e índices y un mapa de color. No optimizar malla.png como fotografía. `node preparar-malla.mjs` la regenera a partir de prototipos/medios/par.gz. Conservar licencia, nombres, dimensiones, recuentos, vistas y créditos vinculados al mismo escaneo. Un cambio de modelo necesita nueva revisión y nueva validación de proporciones, textura, controles, memoria y peso. Confirmar datos con la tienda antes de actualizar afirmaciones.

Desde catalogo-web, `npm run verify -- sneakerwolf` crea una copia aislada y ejecuta pruebas locales. El adaptador usa Playwright externo ya disponible o PLAYWRIGHT_PATH. Para el ensayo de rendimiento, indicar PLAYWRIGHT_PATH al módulo local y ejecutar `node rendimiento.cjs` desde sneakerwolf con el servidor activo. La medición sobrescribe docs/rendimiento.json. El código de prueba no se sirve al visitante.

Para revertir una prueba, detener el servidor y volver a compilar una copia limpia de la última versión conservada. No reemplazar archivos fuente por dist ni modificar el catálogo global. La versión de evaluación inicial se puede consultar aún en prototipos/ruta3.html con el servidor de prototipos indicado en DESIGN. Sin autorización de publicación.
