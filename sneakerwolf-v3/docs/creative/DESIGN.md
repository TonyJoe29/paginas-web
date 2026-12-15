# Sneakerwolf V3 · Dirección digital SW3-P2

[Probar las tres rutas](../../prototipos/index.html) · [Escritorio](../../originales/pruebas/escritorio.jpg) · [Móvil](../../originales/pruebas/movil.jpg) · [Texto al 200 %](../../originales/pruebas/texto.jpg)

El 15 de diciembre de 2026 el usuario aprobó identidad SW3-B1 B dominante, Selección multimarca, con C, Estilo de la tienda. Las letras de los prototipos distinguen recorridos digitales. Los tres respetan esa misma identidad. La decisión digital todavía corresponde al usuario.

## Control previo SW3-V1 y V2

[Registro de procedencia y permisos](ACTIVOS.csv). Codex contrastó las siete huellas SHA-256. Inspección visual manual del 15 de diciembre sobre Chromium 149, [390 px](../../originales/pruebas/activos390.jpg) y [1440 px](../../originales/pruebas/activos1440.jpg), repetida sobre las aplicaciones locales. El agente creativo solo recibió texto. PREPARADO y APTA exclusivamente para los usos conservados en esta muestra. Vigencia limitada a la demostración local. Sin redistribución de originales ni capturas. Sin recomprimir los archivos de negocio para el prototipo.

| Pieza | Uso y control |
|---|---|
| L | Imprescindible. Firma cuadrada íntegra a 75 px, marfil original y nombre accesible. Límite de 150 px de origen. |
| P1 | Sandalia azul. Perfil y suela completos. La tarjeta histórica queda en la imagen, sin usarla como firma actual. |
| P2 | Jordan 1. El par sobre la caja se reconoce por encima de la pieza en primer plano. Se conserva el encuadre original. |
| P3 | Campo. Ambos extremos y la V se distinguen. Sin prometer un color oficial o código de fabricante. |
| M | Contexto en A y pieza central de inspiración en B. Inscripción íntegra. Sin venta de la playera, la gorra o el calzado del fondo. |
| T y H | Retiradas por icono incrustado y riesgo de confundir un archivo de video con un control activo. |

P1–P3 imprescindibles para exploración, ficha y bolsa, una toma de 640 × 640 por producto. Las miniaturas se identifican también por nombre, tono y talla. La ampliación llega al archivo nativo y aporta menos detalle cuando la foto ya se ve a 640 px. Las tomas adicionales requieren nueva asociación y revisión. El permiso declarado cubre a las personas de las fotos para este destino. No se recibió un contrato de publicación.

## Qué cambia entre las tres experiencias

- [A · Selección directa](../../prototipos/a.html). Tres pares comparables y decisión de talla en panel lateral. La persona puede volver a la selección o entrar en la bolsa. En móvil, secuencia vertical. Catálogo filtrable y ficha con jerarquía de producto. Arranque más corto para quien ya sabe qué quiere. Riesgo de repetir el catálogo al ampliar el surtido.
- [B · Dentro de Sneakerwolf](../../prototipos/b.html). La fotografía de tienda conecta dos modelos por contraste, con nombre y precio junto a cada uno. En móvil la foto vestida antecede a las sugerencias. Catálogo asimétrico, ficha de titular condensado y resumen de compra oscuro. Mayor dependencia de campañas con derechos. La foto de espalda aporta contexto, sin afirmar que el conjunto sea comprable.
- [C · Encuentra tu par](../../prototipos/c.html). Filtrar talla antes de comparar, sustituir una opción, revisar la diferencia de precio y abrir la ficha con la talla compatible elegida. Índice de filas desplegables, datos primero en escritorio y bolsa lineal. Riesgo de añadir una decisión a quien solo viene a mirar.

[Investigación](INVESTIGACION.md). Uniqlo y Nude Project informaron categorías y búsqueda, Nike la separación de ayuda y compra, Eme la relación con la escala corporal, FATE la bolsa vacía recuperable y Lust la comparación de entrega y recogida. Se conservaron controles nativos para desplegar, seleccionar y enfocar. CSS únicamente para entrada corta de diálogo y pulsación, frente al cambio directo con movimiento reducido. Sin necesidad de desplazamiento artificial, librerías, 3D ni imágenes sintéticas.

## Crítica y repetición

[Antes, escritorio](../../originales/pruebas/antes-escritorio.jpg) · [Antes, móvil](../../originales/pruebas/antes-movil.jpg) · [Comparación final](../../originales/pruebas/portadas.jpg)

| Hallazgo | Consecuencia y cambio | Evidencia |
|---|---|---|
| La estructura de variantes no exponía sku a la lógica heredada | Todas las tallas aparecían agotadas. Añadido identificador estable modelo + talla. | [Fallo](fallo-sku.json) · [Captura](../../originales/pruebas/fallo-sku.jpg) · [Repetición](antes.json) |
| A repetía «Selección» en aviso y titular | Se priorizó el nombre de los pares y se añadió resumen en el panel rápido. | [A móvil](../../originales/pruebas/a390inicio.jpg) |
| B no precisaba el papel de la foto M junto a los artículos | Se rotuló como inspiración y se acercaron los precios a las fotos. | [B móvil](../../originales/pruebas/b390inicio.jpg) |
| C duplicaba el restablecimiento y ofrecía enlaces idénticos | Mostrar restablecimiento solo con talla elegida. Nombrar los destinos e indicar diferencia de precio. | [C móvil](../../originales/pruebas/c390inicio.jpg) |

La revisión independiente y la segunda pasada textual de dirección coinciden en recomendar A como estructura comercial, B como contexto y C como opción de catálogo. El criterio es que tres referencias documentadas caben juntas y se pueden elegir sin atravesar una campaña. Es una recomendación sin datos de conversión ni aprobación automática.

## Reproducción y límites

En sneakerwolf-v3 con PLAYWRIGHT_PATH apuntando al módulo existente, ejecutar `node prototipos/inspeccion.cjs`, `node prototipos/probar.cjs` y `node prototipos/laminas.cjs`. Abrir el índice HTML de forma local. La carpeta originales es necesaria y está excluida de Git. Las láminas resumen las primeras secciones. Las capturas completas siguen el patrón letra + ancho + inicio, catalogo, ficha o bolsa en originales/pruebas.

[12 recorridos finales](despues.json). Emulación táctil en 320 y 390. Teclado en 768 y 1440. Tamaño raíz al 200 % y control de desborde en las cuatro vistas. Contraste visual de los resultados. Talla agotada, búsqueda sin resultados y recuperación, historial, ampliación, bolsa persistente al recargar, cantidades, entrega exprés, normal y recogida, confirmación, descuento local de inventario y alternativa ante imagen ausente. Sin JS se conservan enlaces a las fotos. Las bases de datos son independientes por ruta. El almacenamiento de archivos locales depende del navegador. Sin afirmar auditoría de lectores de pantalla, teléfonos físicos, rendimiento de red o producción. La tienda definitiva, seguimiento y verificación integral web-verify corresponden a la siguiente fase.
SW3-F2. Aprobada B con compra directa de A. Comparación y correcciones en PROJECT_INTELLIGENCE_REPORT.md.
