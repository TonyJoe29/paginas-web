# Mazatlán V2 · A la vuelta del mar

[Inicio local](dist/index.html) · [Evidencia de fase III](docs/fase-iii-v2/INFORME.md) · [Fotos](docs/creative/v2/CREDITOS.md). Propuesta 01, ¿Mar o plaza?, aprobada el 14 de diciembre de 2026. Demo independiente sin publicación.

Desde esta carpeta ejecutar `node build.mjs` con Node 22 o posterior. Abrir dist/index.html con sus archivos contiguos o usar `node server.mjs` y la dirección de bucle local impresa. El sitio no requiere JavaScript en el navegador. El servidor solo admite GET de la lista de páginas, estilo y fotografías generadas. Las fuentes externas requieren conexión al abrirlas. No hay compras, datos de visitantes ni solicitudes de terceros al cargar.

Se distribuyen los WebP en medios. Regeneración opcional con `node preparar-fotos.mjs`, PLAYWRIGHT_PATH apuntando al módulo disponible y Chromium local. El proceso comprueba SHA-256 y genera variantes sin modificar los originales. Revalidar si cambia el motor de conversión. Actualizar contenido.mjs, build.mjs y fuentes.json de forma conjunta. La plantilla interpola contenido editorial confiable. Mantener identificadores de destinos y textos alternativos al traducir, sin traducir los nombres propios. La versión inglesa queda pendiente.

Desde la raíz del catálogo ejecutar `npm test` y `npm run verify -- mazatlan-cultural-experience` con PLAYWRIGHT_PATH definido en la sesión. La verificación se realiza en una copia temporal limpia. El ZIP V2 de demo contiene únicamente esa salida. Los ZIP previos sin sufijo V2 y el texto siguiente pertenecen a V1.

---

## Documentación histórica

# Mazatlán · Ciudad en celebración

Demostración editorial local no oficial. Español de México. Marca MZ-B1 territorio B y dirección MZ-D1 propuesta 02 aprobadas por el usuario el 14 de diciembre de 2026.

## Abrir y mantener

Abre [la portada](dist/index.html) con la carpeta dist completa. El sitio funciona sin JavaScript ni servidor en Chromium local. La distribución generada se excluye de Git mediante la regla del catálogo. Para reconstruir desde el código fuente usa Node 22 o posterior desde esta carpeta.

```powershell
node build.mjs
node server.mjs
```

El servidor opcional imprime una URL de bucle local y termina con Ctrl+C. Solo sirve las entradas conocidas. Para actualizar las crónicas edita contenido.mjs y documenta las referencias en fuentes.json. Los textos son de autoría local de confianza. El generador interpola contenido, así que no admite entradas sin revisar. Mantén las rutas y los identificadores de las secciones para conservar enlaces. Los paseos, etiquetas comunes y plantilla están en build.mjs. Para inglés, separar estos textos comunes y la colección por idioma, preservar los topónimos, traducir etiquetas accesibles y declarar el idioma en cada página. La edición inglesa está pendiente.

La salida reúne cinco crónicas, tres paseos con enlaces propios y un índice de fuentes. Los enlaces bibliográficos salen a sitios públicos únicamente al pulsarlos. Sin recursos externos durante la carga, analítica, envío de formularios ni almacenamiento. El archivo de Carnaval no ofrece programación vigente.

## Verificación

Desde la raíz Git, con Playwright y Chromium ya disponibles. Si el módulo no se resuelve, define PLAYWRIGHT_PATH para la sesión con la ruta local de Playwright. No requiere instalación en el equipo del piloto.

```powershell
npm test
npm run verify -- mazatlan-cultural-experience
```

El adaptador usa una copia temporal con lista de entradas, compilación, servidor efímero y pruebas independientes de navegador y recorridos. Los paseos usan fragmentos locales como paseo-3. Al volver desde una parada se conserva la lista activa sin almacenar datos. La raíz de evidencia se imprime en consola. El control de imágenes del catálogo omite SVG, por lo que la suite comprueba además el tamaño de cada ilustración. Al añadir rutas, actualizar web.json, la lista de archivos servibles y las pruebas. Para retirar la demo, detener el servidor y conservar fuentes y documentación. No se cambió ninguna configuración compartida.

[Informe final comparativo](docs/fase-iv/INFORME.md) · [Decisiones y evidencia](docs/checkpoint.md) · [Brief](docs/creative/CLIENT_BRIEF.md) · [Marca](docs/creative/BRAND.md) · [Diseño](docs/creative/DESIGN.md) · [Inventario](docs/creative/ACTIVOS.md)
