# VÉRTICE · Entrega comercial

[Presentación de cuatro láminas](Presentacion.html) · [Especificación](docs/ESPECIFICACION.md) · [Sistema y recursos](docs/DISENO.md) · [Pruebas y evaluación](docs/VERIFICACION.md)

Firma, superficies y propuestas ficticias. El sitio se ha preparado para una demostración privada. Para la presentación sin servidor, abrir Presentacion.html junto a la carpeta img. Para probar las interacciones del sitio, usar el servidor.

## Arranque

Node.js 22 o superior. Probado con 22.12.0 en Windows. Desde esta carpeta, sin instalar paquetes, ejecutar en orden

```powershell
npm run build
npm start
```

Abrir [inicio](http://127.0.0.1:4173/). Detener con Ctrl+C. El servidor lee dist en cada petición. Volver a compilar y recargar después de editar. Para una entrega limpia, compilar en una copia nueva sin dist previo, pues el generador no borra archivos retirados.

## Recorrido de presentación

1. Cambiar de casa con las miniaturas y volver a Horizonte. Abrir «Ver proyecto» y comparar el trazo con el render, luego la iluminación.
2. En Proyectos filtrar por Hotelería. Desde Hotel Marea avanzar al siguiente caso. Las seis fichas tienen URL propia.
3. Entrar en Servicios, recorrer las cinco etapas y abrir «Iniciar proyecto». Probar una consulta vacía y otra ficticia. Reiniciar. No existe buzón, registro, presupuesto calculado ni notificación real.

## Contenidos y mantenimiento

- Editar los seis registros en src/proyectos.mjs. El orden determina la portada, miniaturas y siguiente caso. Conservar los identificadores de ruta. El primer caso contiene el comparador. Si cambia el número de fichas, actualizar también el indicador 06, textos y pruebas en build.mjs y pruebas/. Cada registro contiene identificador, nombre, lugar, categoría, superficie, tipo, titular, relato, detalle, materialidad y descripción visual.
- build.mjs genera la cabecera, pie, páginas, filtros, servicios, etapas y opciones de consulta. Usar solo textos revisados de confianza, escapando caracteres HTML, pues las plantillas no son un CMS. src/proceso.mjs contiene el dibujo de cada etapa.
- src/main.css controla composición y movimiento. src/app.js añade interacciones. Los WebP ya están procesados. Para sustituirlos conservar nombres, tamaños, proporción y revisar recortes y descripciones. Para regenerar desde originales con Sharp disponible ejecutar node optimizar.cjs y después npm run build.
- npm test desde otra consola, con el servidor activo y Playwright con Chromium disponible. Si el módulo no está en la caché detectada de este equipo, definir PLAYWRIGHT_PATH con la ruta absoluta al módulo playwright. Para la prueba adicional node pruebas/visual.cjs y la optimización, NODE_PATH debe apuntar al directorio que contiene sharp. Aquí se usó $HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules. Estas herramientas son opcionales para servir y compilar.

## Despliegue privado y producción

Publicar únicamente el contenido de dist en la raíz de un alojamiento estático con HTTPS, previa autorización. Servir index.html por defecto, archivos .html directamente, 404.html con estado 404 y MIME correctos para SVG, JS, CSS y WebP. Probar enlaces directos en un entorno de ensayo. Restringir el acceso a la demo en el servidor. El noindex intencional no constituye control de acceso. No exponer originales, pruebas o fuentes. Conservar la versión anterior para reversión.

Replicar CSP del HTML en cabeceras y añadir frame-ancestors 'none', X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin y protección de encuadre. Comprimir texto y revalidar imágenes al cambiar de versión. server.mjs solo sirve para pruebas locales.

Antes del lanzamiento real, verificar identidad, datos, proyectos, licencias y contacto. Aprobar privacidad y retención, incorporar consentimiento cuando proceda y construir un destino seguro con validación del servidor, límites y protección de abuso. Cambiar la política de conexiones solo para ese destino y probar errores, recepción y borrado. Sustituir los textos de simulación únicamente después. Aprobar dominio, metadatos sociales, URL canónicas y sitemap antes de permitir indexación. Repetir pruebas en Safari, Firefox, lectores de pantalla y equipos físicos con red móvil.

Como mejoras opcionales se pueden integrar un gestor editorial si hay publicaciones frecuentes, un CRM con trazabilidad consentida o un visor de maquetas al disponer de geometría autorizada.
