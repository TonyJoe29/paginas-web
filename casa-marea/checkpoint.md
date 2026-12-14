# Checkpoint · 13 diciembre 2026 · Mazatlán

Sitio nuevo, método Double Diamond, ficha única proyecto.md. Piloto 05 completado para uso local sobre 16042aa. Selección [Luna](luna/index.html), conservar [Sol](sol/index.html) para comparación. Autorización limitada a subir este piloto a main. Sin publicación web. No modificar el sistema compartido. Decisión y límites en [comparación](comparacion.md), estrategia en [dirección](direccion.md), operación y estimaciones en [README](README.md).

## Verificación de salida

- Node 22.12.0, Playwright 1.61.0, Chromium 149.0.7827.55. npm test del catálogo 16/16. Adaptador propio para dos demos sin compilación, node verificar.mjs desde esta carpeta. Sin ejecución de suites de otros sitios.
- [Informe final](evidencia/control.json) 14 diciembre 00:00:27 UTC, día 13 local. Seis hashes de fuentes LF comprobados y trece fotos cotejadas. Diez vistas sin incidencias, 46 capturas finales. [Inicio móvil](evidencia/luna-390-inicio.jpg), [escritorio](evidencia/luna-1440-pagina.jpg), [error](evidencia/luna-390-error.jpg), [resultado](evidencia/luna-390-resumen-terraza.jpg). Prefijos sol y luna, anchos 320, 390, 768 y 1440. Sin JS solo 390 con aviso y oferta.
- Teclado en ocho recorridos con JS. Omisión de cada selector, foco y mensaje, recuperación, Terraza para dos con siete noches y Paseo por 17 500 MXN, editar conservando datos, cambiar a Patio para una persona con una noche y Descanso por 1 800. Conteo del guion ampliado, 32–38 Tab Luna y 59 Sol, incluye errores inducidos y vuelta a portada. No estima pasos mínimos. Prueba adicional file:// en ambas con Patio, dos personas, tres noches y Paseo por 5 400 MXN, sin errores de consola.
- Sin destinos externos ni almacenamiento observado. Opciones cerradas, sin información personal. CSP en meta y noindex. Solo GET locales durante la prueba HTTP. El control de navegador comprueba cookies visibles y almacenamiento local y de sesión. Sin servidor de aplicación, autenticación ni pruebas de producción.
- Movimiento interrumpido por salida del puntero a 75 ms. Muestras temporales con movimiento normal en 390 y 1440, ninguna animación ni transición registrada en reducido a 320 y 768. Sin medir FPS. Ventanas emuladas, sin dispositivos físicos, tecnologías de asistencia ni certificación WCAG.

| JS | Bytes iniciales | LCP ms por ancho ascendente | CLS inicial máximo |
|---|---:|---|---:|
| Luna | 655 828 | 168 / 124 / 116 / 136 | 0,00299 |
| Sol | 1 305 703 | 120 / 136 / 140 / 172 | 0,00597 como cota |

Cumplen 2 MB, 2 500 ms y 0,1. Archivos únicos solicitados sin cabeceras, contexto limpio local, una observación final por ventana, sin limitar conexión o CPU. Lectura temprana tras observar LCP y esperar 450 ms. Sin métricas de campo, INP ni Lighthouse. Ceros de rendimiento sin JS significan sin instrumentación.

## Correcciones y revisión

Primera pasada descartada por edición concurrente en Luna. [Corte evaluado](evidencia/antes.json) a las 23:58 UTC con hashes ya estables. Revisores independientes nativos de diseño, seguridad, código y rendimiento. Seguridad observó una versión intermedia con campo oculto y CSS pendiente, resueltos antes del corte estable. Código señaló el enlace de salto. Se reprodujo desplazamiento de cabecera de 24 px en Sol. El juez observó el [resumen sin contorno](evidencia/antes-sol-resumen.jpg). Se sacó el salto del flujo y se extendió el estilo de foco a títulos. [Resultado corregido](evidencia/sol-320-resumen-terraza.jpg). No se recalificó el experimento. Prueba ampliada verifica posición estable y contorno del resumen. Una ejecución terminó antes de recibir LCP, se sustituyó la espera fija por espera del observador y margen de captura. Regresión final completa. Control de movimiento integrado por responsable y revisión de medidas, sin perfil de movimiento separado. Las notas de implementación son históricas.

Sin bloqueo para la demo. Despliegue pendiente de validaciones y permisos enumerados en README. Para retirar el piloto basta revertir su commit aislado previa autorización. No requiere migración de datos ni desactivar servicios.

Revisor E2E independiente confirmó en lectura el contorno de 3 px, igualdad de resultados entre cortes y recuperación de omisiones. Prueba de apertura directa realizada por responsable por separado.
