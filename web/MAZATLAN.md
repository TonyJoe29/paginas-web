# Experimentos de Mazatlán · 13 diciembre 2026

[Taquería](../tacos-luis-del-verde/docs/checkpoint.md) · [Pilates](../kaizen-pilates/docs/checkpoint.md) · [VÉRTICE](../vertice/docs/checkpoint.md) · [ESTRATO](../estrato/docs/checkpoint.md)

## Método y revisión

Ciclo V1.0 del taller sobre el método del catálogo. Fuente y opciones antes del código, versión inicial 6bee715, revisiones independientes de diseño móvil y escritorio, código y hechos, y QA del adaptador. El responsable contrastó fuentes y ejecutó las pruebas. Se prefirieron fotos reales autorizadas del lugar. Sin permiso demostrable, los ejemplos llevan aviso y las fotos del negocio se consultan en origen. No hay aprobación de los negocios.

Páginas autónomas sin compilación. El adaptador [estatico.mjs](estatico.mjs) usa controles.mjs, lista cerrada de archivos leídos en memoria y servidor efímero local. Los sitios antiguos conservan su verificador. Node 22.12.0, Playwright 1.61.0 y Chromium 149.0.7827.55, sin limitación de CPU o red, DPR 1, ventanas emuladas. Falló el arranque de Playwright 1.62.1 por falta de su navegador. Se reutilizó la versión del catálogo. En Tacos se corrigió una comparación del aviso transformado a mayúsculas por CSS antes de capturar la referencia.

Mediciones de carga con JS a 1440, 768, 390 y 320 px, más 390 sin JS. Una muestra por condición y versión. Las capturas son de página completa. Se validaron etiquetas, foto, título principal, ausencia de desborde, anclas, foco al tabular, respuestas nativas, regreso y movimiento reducido. Intentos GET fuera de lista y POST sintético rechazados solo en el servidor local. La política del navegador bloquea tráfico ajeno y peticiones distintas de GET. La prueba no mide la operación de sitios externos ni realiza llamadas. El identificador del informe es la huella SHA-256 de nombres y archivos servibles, no la del repositorio completo.

## Rúbrica global V1.0

Dos criterios de medio peso por dimensión. J es juicio profesional, M medición y C cotejo. Las celdas muestran puntos iniciales → finales sobre el mismo subconjunto evaluable. P indica pendiente. Definición retrospectiva para diagnóstico, sin ensayo ciego ni umbral de aprobación comercial.

| Dimensión | Peso | Tacos | Kaizen | Evidencia y alcance |
|---|---:|---|---|---|
| Dirección de arte | 15 | 15 → 15 | 15 → 15 | J. Jerarquía de nombre y composición preservada en capturas de 1440 y 390. |
| Originalidad | 10 | 5 → 5 | 5 → 5 | J. Composición distinta a los dos carruseles previos. Identificación sin marca pendiente. |
| Fidelidad | 15 | 7,5 → 7,5 | 7,5 → 7,5 | C. Procedencia, licencia y rótulo de la foto. Contraste primario completo pendiente. |
| UX | 10 | 5 → 5 | 5 → 5 | M. Recuperación al cerrar respuesta con teclado. Prueba sin ayuda con usuarios pendiente. |
| Utilidad comercial | 10 | 0 → 5 | 0 → 5 | J. Claridad de la propuesta para el visitante. Tacos adelanta la naturaleza independiente antes del teléfono. Kaizen identifica primera clase y prioriza confirmar antes del trayecto. Impacto real pendiente. |
| Movimiento | 10 | 10 → 10 | 10 → 10 | J/M. Transiciones limitadas a navegación y estados. Abrir y cerrar con reducción sin actividad observada. |
| Ingeniería | 10 | 10 → 10 | 10 → 10 | M/C. Entrega estática reproducible y frontera de archivos y métodos verificada. |
| Rendimiento | 10 | 10 → 10 | 10 → 10 | M. Foto menor de 500000 B, CSS menor de 50000 B, LCP hasta 2500 ms y CLS hasta 0,1. |
| Accesibilidad | 5 | 2,5 → 2,5 | 2,5 → 2,5 | M. Teclado y contorno de foco. Lectura asistida pendiente. |
| Verificación funcional | 5 | 2,5 → 5 | 2,5 → 5 | M. Recorridos básicos. La condición adicional de altura mínima de 24 px fallaba al inicio y se cubrió en regresión. |
| Parcial | 100 | 67,5 → 75 | 67,5 → 75 | Cobertura 75/100 por sitio. No extrapolar a nota global. |

La altura es una señal de diseño, sin medir anchura ni excepciones de espaciado. No acredita WCAG. El aumento de 5 puntos es interpretativo y 2,5 corresponde al criterio funcional. No sumar los controles nuevos como si fueran resultados empresariales.

## Comparación con las demos de arquitectura

| Proyecto | Vistas | LCP máximo local ms | CLS máx. | Composición |
|---|---:|---:|---:|---|
| VÉRTICE | 40 | 724 | 0 | Carrusel y miniaturas |
| ESTRATO | 4 | 352 | 0 | Escenas editoriales interactivas |
| Tacos | 5 | 212 | 0 | Cartel dividido y comanda |
| Kaizen | 5 | 188 | 0 | Cabecera central y fotografía en arco |

VÉRTICE y ESTRATO proceden de la ronda local del 13 de diciembre sobre a8d83e1, ejecuciones ef667b9d y c614ac8f. Son distintas a los informes históricos de sus carpetas. Hay diferencias de funcionalidad, ventanas, servidor y cantidad de rutas. El nuevo par requirió menos interacción y no permite atribuir su LCP al método. La cobertura histórica de rúbrica era de 15 puntos, sin comparación de notas.

**Mejora demostrada dentro de esta ronda.** Se conservaron capturas de las dos versiones, indicadores de altura por vista y una regresión de regreso al inicio. Ambos eliminaron las alturas inferiores al umbral. El revisor independiente distingue las dos propuestas entre sí y frente al patrón anterior. Es juicio visual. Los procesos previos ya tenían revisión y mediciones.

**Pendiente.** Validación del negocio, permisos para fotos locales, hardware real, Safari, tecnologías asistivas, conversión y coste de producción. No usar estos dos casos para imponer un estilo o declarar superioridad del proceso. Repetir en otra categoría con una tarea definida antes del diseño. Considerar una prueba reutilizable de anclas y geometría tras validar su transferencia. No se promovieron reglas globales.
