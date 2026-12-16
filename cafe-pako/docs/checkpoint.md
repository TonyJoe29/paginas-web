# Café Pako · Checkpoint V1

15 de diciembre de 2026 · Catálogo en main, base d6a36e3 · Sitio nuevo. [Especificación activa](proyecto.md) · [Decisiones](decisiones.md) · [Aceptación](../pruebas/README.md).

## Cierre de V1 · 16 de diciembre de 2026

**Candidato a portafolio.** Joe revisó la demo y decidió conservarla tal como está. La selección definitiva para el portafolio sigue abierta. No quedan cambios de diseño o contenido solicitados para V1.

Alcance autorizado para este cierre: incorporar el proyecto al repositorio de GitHub del catálogo. El sitio sigue siendo una demostración ficticia local. No se ha solicitado desplegarlo. Se mantienen el nombre Café Pako, los textos y las imágenes actuales.

**Verificación del cierre.** Se repitió web-verify en una copia temporal (a547bdec-524f-4067-9bb0-69c3e093e740). Pasaron 8 recorridos, 41 cargas y 35 comprobaciones de enlaces. La huella de entradas coincide con la entrega local. LCP máximo 560 ms y CLS máximo 0,000561 en Chromium local. Se conservaron cuatro espacios finales del texto OFL original y de sus copias en comentarios CSS.

## Entrega local · 16 de diciembre de 2026 UTC

Joe pidió completar la fase de desarrollo a partir de V1. Autorizó descargar únicamente las tipografías y sus licencias. Se implementó la demo con HTML, CSS y JS nativos, firmas SVG trazadas, mapa ficticio y fuentes locales. [Procedencia](recursos.md). Usar el [README](../README.md) para abrir o reconstruir.

Node 22.12.0, Playwright 1.61.0 y Chromium 149.0.7827.55. Desde el catálogo, 16 pruebas de controles superadas y `npm run verify -- cafe-pako` con PLAYWRIGHT_PATH local. Resultado de la ejecución aa5e8923-013b-4b8f-82fb-922987cae372 sobre d6a36e3, huella de entradas 2b89e3d010f29f9235e91123ebc2fdb8fc4c38ae8111f769af720231660a0e76. Los informes y capturas quedan en pruebas/evidencia/v1, fuera de Git. Paquete cafe-pako-v1.zip cotejado por SHA-256 contra los 64 archivos locales. Sin commit ni publicación.

**Resultados.** Ocho recorridos, 35 comprobaciones de enlaces y 41 cargas. Máximo de código 23 352 bytes, imagen 433 294 bytes y primera carga 560 099 bytes. LCP máximo 228 ms y CLS máximo 0,000561. Cinco muestras frías y cinco calientes por ancho con JS, en el equipo local sin limitación de CPU o red y sin caché compartida entre pares. Una carga adicional a 390 sin JS. Valores de laboratorio.

| Ancho | LCP frío mediana / p75 (ms) | LCP caliente mediana / p75 (ms) | CLS frío mediana / p75 | CLS caliente mediana / p75 |
|---|---|---|---|---|
| 320 | 156 / 168 | 32 / 32 | 0 / 0 | 0 / 0 |
| 390 | 148 / 152 | 32 / 32 | 0 / 0 | 0 / 0 |
| 768 | 180 / 180 | 32 / 36 | 0,000409 / 0,000409 | 0 / 0 |
| 1440 | 204 / 216 | 80 / 92 | 0,000560 / 0,000560 | 0 / 0 |

**Correcciones comprobadas.** Se importaron imágenes de plantillas en el documento activo para poder decodificarlas. Se corrigió texto de reserva expuesto con JS, se ajustó el encuadre del patio y se separaron ocho imágenes ligeras para el modo estático. La carga sin JS pasó de 1 004 989 a 560 099 bytes. El gesto táctil se ensayó con muestras espaciadas. Verificado teclado, cambio rápido, reducción, fallo y reintento de foto, historial y ampliación de texto. Revisión visual propia sobre capturas. Sin prueba física, medición con usuarios ni revisión independiente. Siguiente decisión de Joe sobre el acabado visual.

## Registro histórico · Preparación previa

Joe pidió especificación y estructura. La elección de identidad y las maquetas proceden de la conversación de Café Pako. El prototipo de movimiento es una referencia exploratoria. No trasladar su botón de recorrido al sitio. La lámina del sistema orienta medidas. Faltan la aplicación y sus pruebas reales.

Se prepararon las carpetas de documentación, datos, medios y pruebas. Se conservó el paquete de originales fuera del catálogo. El archivo de respaldo se llama `cafe-pako-originales-v1.zip`. No incluirlo en dist. No hay cambios requeridos en la raíz compartida.

## Evidencia

- Revisión local por Codex, sin agentes independientes ni red. Contratos creativos aplicados manualmente a la dirección ya elegida. Se consultaron las reglas del catálogo y la plantilla de HQ.
- Entorno Node 22.12.0 y Sharp 0.35.5 local para inspección de recursos. No son dependencias añadidas al navegador. Verificar hashes con [inventario](../datos/fotos.json), dimensiones por decodificación, correspondencia de la carta con las fotos y enlaces relativos de Markdown.
- La primera comprobación detectó el enlace aún pendiente a este checkpoint. Tras incorporarlo se resolvieron los 39 enlaces locales. Se decodificaron las 7 referencias y los 51 WebP (9 574 370 bytes en total, 433 294 como máximo por imagen), se contrastaron sus dimensiones y SHA-256 y se cotejaron las huellas de los 17 PNG de origen. Las tres categorías tienen foto y los 12 precios son enteros positivos en céntimos.
- Se aplicaron validarRuta a los recursos web y revisarArchivo a las entradas con los controles del catálogo. Los 68 archivos nuevos están dentro de cafe-pako/. Sin commit.
- El adaptador de navegador aún no existe. No hay métricas de carga ni dictamen de calidad de la interfaz. No se ha publicado ni autorizado difusión.

## Próximo paso previsto al inicio · histórico, ya completado

Revisar el [sistema](creative/referencias/sistema.png) y la ficha con Joe, cerrar firmas y fuentes locales con su procedencia y preparar el mapa conceptual. Después, construir la primera ruta navegable y aplicar las pruebas de salida. Mantener el acceso a carta y horario si falla cualquier mejora visual.
