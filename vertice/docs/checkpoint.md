# Cierre de integración web · 12 de diciembre de 2026

Sitio revisado en catalogo-web/vertice. Se conserva [la especificación de la demo](ESPECIFICACION.md). El informe del piloto original corresponde a la versión previa.

## Ciclo de revisión

| Problema | Cambio | Comprobación |
|---|---|---|
| El puerto fijo podía apuntar a otra copia de VÉRTICE | Servidor hijo local con puerto asignado por el sistema, URL comunicada por IPC y ejecución en carpeta temporal | Ambas suites verifican la misma URL e identificador |
| Etiquetas arbitrarias podían satisfacer un mínimo de recorridos | Lista de comprobaciones explícitas en web.json | Se rechaza la sustitución por etiquetas de relleno |
| Una transición breve podía pasar inadvertida al terminar | Muestreo durante la interacción con movimiento reducido | 271 fotogramas muestreados en la portada, sin animaciones activas observadas |
| Las anclas de una ventana podían ocultar defectos de otra | Comprobación antes de limpiar el mapa en cada contexto | 86 comprobaciones de destino, incluidas repeticiones por tamaño y modo JS |
| Los procesos heredaban variables no necesarias | Lista acotada para las pruebas, el servidor y la compilación | Compilación y navegador correctos con el entorno reducido |

## Evidencia

Se ejecutó `npm run verify:review` desde la raíz Git. Se aprobaron 16 pruebas de los controles, la comprobación del [dictamen histórico](../../web/evals/README.md), 40 vistas y 30 comprobaciones adicionales. El [resumen de ejecución](ultima-verificacion.json) registra la huella del contenido probado sobre la revisión Git de partida. Chromium local, sin limitación de red ni CPU. Máximo LCP registrado de 300 ms y CLS máximo de 0. En móvil emulado de 390 px se inspeccionaron la portada y el estado tras cambiar a Casa Loma con el foco en el botón de avance.

Las capturas de la ejecución nueva son temporales. El directorio pruebas/evidencia del repositorio conserva el piloto histórico. No se probó hardware físico, Safari ni datos de campo. La revisión independiente detectó los tres problemas de evidencia de recorridos, movimiento y anclas. Los seis perfiles son configuraciones disponibles para revisiones posteriores, no seis ejecuciones independientes acreditadas. No se solicitó publicación de la demo.
