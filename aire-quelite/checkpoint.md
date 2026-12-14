# Piloto 06 · 13 de diciembre de 2026

**Apto para presentar como propuesta.** Recomiendo [Lima](lima/index.html) con el síntoma incorporado. [Sal](sal/index.html) queda como alternativa. Abrir cualquiera de los dos HTML localmente. [Investigación y límites](README.md) · [Presentación, presupuesto y permisos](propuesta.md) · [Capturas de la comparación](docs/comparacion) · [Regresión final](docs/final).

## Diseño del ensayo

Checkout principal 3a8f983, catálogo sin cambios en las adaptaciones, perfiles ni dirección respecto de 16042aab9bf3cdf83bc5db3e35c9ba012a1208ae. Global Stack FROZEN. Brief y activos congelados antes de escribir frontend, objeto Git 291a7c83902422f52cfc44b10690cbaf618c4f0d. Dos agentes worker sin historial compartido, misma configuración predeterminada, límite solicitado de 3000 tokens de código y contrato común de interacción. Asignaciones entregadas por separado. Separación por instrucciones en checkout compartido, sin aislamiento del sistema operativo ni comprobación del consumo efectivo. La interfaz de prueba común restringe parte de la libertad de diseño. B añade una intervención creativa previa, con coste adicional de una consulta especializada.

A, Lima, flujo habitual. Pregunta abierta, servicios y situaciones agrupados, ventilador gráfico y solicitud redactada. B, Sal, web_creative_director invocado antes de implementar, respuesta V0.2 TRIAL, exploración. Gráficos de ambas demos creados para el piloto el 13 de diciembre, SVG decorativos integrados en cada HTML, sin fotografías, recursos importados ni créditos externos. Ilustran la categoría, sin valor probatorio sobre el negocio. Identidad tipográfica provisional. Permisos comerciales pendientes.

## Doble diamante de Sal

1. Descubrir. F1 aporta síntomas y servicios. F2 sugiere pedir marca. F3 indica que algunas personas conocen capacidad y cantidad. No exigir capacidad ni marca conocida. Visita móvil desde redes como hipótesis.
2. Definir. La adaptación local copywriting contrapuso «Prepara tu consulta de instalación, mantenimiento o reparación» a «¿Tu minisplit gotea o ya no enfría?». Elegimos la pregunta para entrar desde una preocupación concreta. El botón explica que prepara una consulta de prueba.
3. Desarrollar. Bocetos propios del director. Sin depender de color, marca o foto, la pregunta y las filas deben bastar para reconocer el problema. La adaptación impeccable motivó contrastar la masa tipográfica izquierda con un minisplit horizontal y una gota, con selección también textual. Sin medir por separado la contribución de cada técnica.

| Ruta | Escritorio | Móvil | Decisión |
|---|---|---|---|
| Situación | Pregunta y filas junto al dibujo y la ficha | Síntoma → ficha → resumen | Elegida por vocabulario de F1, poco peso y acceso para quien duda. Riesgo de sesgo hacia reparación. |
| Comparación | Tres columnas de servicios y simulador debajo | Índice → fichas sucesivas → consulta | Fácil de mantener, requiere distinguir categorías antes de elegir. |
| Relato | Frase editable junto a vista previa | Conversación paso a paso con retroceso | Más personal, oculta alternativas y exige mantener más estados y foco. |

4. Entregar. Medir identificación de reparación, corrección de marca vacía, edición y comprensión del siguiente paso. Sin animaciones ni necesidad de referencias estéticas externas.

## Evaluación ciega anterior a las correcciones

web_design_reviewer recibió capturas renderizadas y fuentes con nombres neutrales, sin asignaciones. Una evaluación experta simulada. Puntaje sobre cinco con peso uniforme. No son tasas de conversión.

| Dimensión | Lima A | Sal B |
|---|---:|---:|
| Claridad | 4 | 5 |
| Confianza | 4 | 4 |
| Diferenciación | 5 | 4 |
| Utilidad comercial | 4 | 4 |
| Potencial de conversión | 5 | 4 |
| Accesibilidad | 4 | 4 |
| Ingeniería | 4 | 4 |
| Activos | 5 | 5 |
| Coste por complejidad | 5 | 5 |
| Mantenimiento | 4 | 4 |
| Total | 44 | 43 |

El revisor identificó reparación en ambos casos. Prepararía localidad, cantidad, marca, capacidad, ubicación y duración del goteo. Entendió que faltaría confirmar cobertura, coste y disponibilidad por un canal verificado y que no había reserva. Prefirió la guía visible y la solicitud reutilizable de Lima. Sal resolvió mejor la duda y retuvo el síntoma. Un punto con un juez no establece superioridad general. No se midieron clientes, ventas ni efecto causal. La revisión independiente de seguridad y la de código no encontraron bloqueos para la demo. Riesgo residual de asociación pública del nombre con una propuesta independiente.

## Correcciones y pruebas

- Ronda original 7f15191, [mediciones](docs/comparacion/resultado.json). Lima 8268 B y Sal 8078 B en la copia Windows con CRLF de los seis archivos de interfaz antes de normalizar Git. Diez vistas, seis recorridos en cuatro anchos, LCP máximo 132 ms y CLS 0. [Lima omitía el síntoma](docs/comparacion/lima-390-resumen.jpg) porque agrupaba dos fallos. [Sal dejaba una flecha huérfana](docs/comparacion/sal-320-error.jpg).
- Tras cerrar puntuaciones se separaron goteo y falta de frío en Lima y se añadió el síntoma al resumen. Se retiró la flecha de Sal y se desactivaron controles inertes sin JS. El servidor devuelve 404 si falta un archivo. Puntuaciones sin recalcular. [Mensaje corregido](docs/final/lima-390-resumen.jpg) y [error a 320](docs/final/sal-320-error.jpg).
- [Resultado final](docs/final/resultado.json) y [detalle](docs/final/browser.json). Lima 8656 B y Sal 8150 B. Diez vistas, diez enlaces internos, nueve casos por cuatro anchos, incluidos marca desconocida y orientación. Teclado al elegir goteo, foco, rechazo, recuperación, edición, texto del resumen, reducción de movimiento y lectura sin JS a 390. Cero incidencias de navegador o solicitudes fuera de lista local. LCP máximo 132 ms, CLS 0, una muestra por vista con JS. Emulación Chromium 149, sin dispositivos físicos, usuarios, lector de pantalla ni auditoría WCAG. Foco y teclado comprobados parcialmente. Sin prueba de carga en red móvil.
- Reproducir desde raíz con Node 22, Playwright 1.61 y Chromium disponibles. Indicar PLAYWRIGHT_PATH al módulo si no está instalado localmente. Ejecutar `npm test` (16 aprobadas), `npm run evals` (registro histórico 11/12 y 12/12) y `npm run verify -- aire-quelite`. Cada resultado indica revisión de partida y huella de entradas, fechas UTC. Para servidor manual ejecutar desde la carpeta del piloto `node build.mjs` y luego `node server.mjs`. Sin servicios externos.
- Próximo ensayo propuesto con autorización. Mantener diseño fijo y variar solo si el mensaje arrastra el síntoma. Pedir a personas locales que expliquen qué compartirían y qué sigue pendiente. Repetir en otro oficio antes de modificar el método compartido. Sin cambios globales ni autorización de publicación.
