# Café Pako · El imperdible de tu rutina

Demo ficticia de una cafetería en la Costa Tropical de Granada. Una página para conocer a Pako, elegir qué pedir y encontrar el callejón.

**V1 · Demo local.** [Abrir la página construida](dist/index.html). Para reconstruir desde `cafe-pako/` con Node 22, ejecuta `node build.mjs`. Abre el archivo directamente o usa `node server.mjs` y la dirección de bucle local indicada en consola. Detén el servidor con Ctrl+C.

[Especificación de desarrollo](docs/proyecto.md) · [Diseño](docs/creative/DESIGN.md) · [Último estado](docs/checkpoint.md) · [Pruebas](pruebas/README.md)

![Sistema visual Pako Rojo](docs/creative/referencias/sistema.png)

## Dónde trabajar

| Ruta | Contenido |
|---|---|
| [docs](docs/proyecto.md) | Especificación única, decisiones, identidad y referencias. Fuera del paquete público. |
| [datos/carta.json](datos/carta.json) | Carta de ejemplo en céntimos de euro. Editar aquí antes de construir. |
| [datos/fotos.json](datos/fotos.json) | Inventario de imágenes con tamaños, texto alternativo, encuadre y huellas. |
| [sitio/fotos](sitio/fotos) | WebP en tres anchos por toma. Las rutas de imágenes parten de sitio/. |
| [pruebas](pruebas/README.md) | Recorridos de aceptación y contrato del catálogo. |

## Mantenimiento

Edita la carta en céntimos y reconstruye. Para fotos nuevas, comprueba las tres variantes, sus SHA-256, el texto alternativo y el recorte antes de actualizar el inventario. Los archivos de dist/ se regeneran y quedan fuera de Git. Empaqueta solo una construcción limpia. Ninguna visita necesita conexión.

Desde el catálogo, con Playwright y Chromium disponibles, ejecuta `npm run verify -- cafe-pako`. Si Playwright no se resuelve localmente, indica su directorio absoluto en PLAYWRIGHT_PATH. Consulta la [procedencia de los recursos](docs/recursos.md).
