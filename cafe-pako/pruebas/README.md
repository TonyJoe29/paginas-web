# Aceptación y salida · V1

Plan para la [especificación](../docs/proyecto.md). Resultados de la demo en el [checkpoint](../docs/checkpoint.md).

## Recorridos obligatorios

| ID | Acción | Resultado esperado |
|---|---|---|
| atajos | Con teclado abrir La carta, ir a Cómo llegar y volver con historial. | Foco visible, título libre de barra, orden correcto y URL local. |
| carrusel | Pasar de 01 a 05 con anterior, avanzar y cambiar rápido de sentido. Repetir con gesto y botones. | Un único estado final, índice y alt coherentes, sin bloqueo vertical ni avance automático. |
| carta | Probar las tres categorías con tacto y teclado, volver a Calientes. | Lista, precio, imagen y selección coinciden. Cortado 2,00 €. No salta la galería. |
| ubicacion | Identificar entrada y horario del domingo. | Dos mesas, 8:00–15:00, aviso de ficción, sin navegación externa. |
| sin-js | Desactivar JavaScript a 390 px. | Todas las categorías y horarios legibles, anclas activas, sin controles muertos. |
| fallo-foto | Interrumpir la primera foto y otra durante el cambio. Restaurar y reintentar. | Texto y orientación estables. Recuperar la imagen sin recargar toda la página. |
| movimiento | Interrumpir transiciones y repetir con reducción activada. | Respuesta inmediata al reducir. Registrar «Movimiento reducido» con varios fotogramas. |
| galeria | Recorrer con teclado y dedo, ampliar texto al 200 %. | Sin contenido oculto, recortes indebidos, pérdida de foco ni desborde horizontal. |

## Contrato implementado

La [configuración](../web.json) declara entradas, límites y recorridos para [web-verify](../../web/README.md) y [el ejecutor](../../web/verificar.mjs). Declarar cada archivo de pruebas por separado para excluir la guía y la evidencia.

Node ≥22, Playwright y Chromium. El servidor recibe WEB_TEST_PORT y devuelve por IPC la URL local con puerto asignado. Ambas suites usan WEB_TEST_URL y WEB_RUN_ID. Conservar browser.json y recorridos.json en pruebas/evidencia de la copia temporal. Revisar los scripts antes de ejecutar `npm run verify -- cafe-pako`. No ejecutar el cierre de otro cliente.

## Presupuestos propuestos

- `codigo` ≤ 90 000 bytes de CSS y JS combinados. `imagen` ≤ 450 000 bytes por imagen. Primera vista ≤ 800 000 bytes transferidos, incluidas fuentes. Diferir lo demás. Una imagen de apertura por dispositivo.
- `lcp` ≤ 2500 ms y `cls` ≤ 0,10 por vista medida con JS. Rechazar cualquier exceso. Sin datos de campo.
- Probar 320, 390, 768 y 1440 px y 390 sin JS. Comprobar al menos cinco cargas frías y cinco calientes por escenario con JS. Registrar mediana, p75, navegador, CPU, red, tipo de dispositivo, interacción diferida y alternativa ligera. Distinguir emulación de prueba física.
- Inspeccionar CSP, noindex, navegación local, estados de error y ausencia de formularios, solicitudes externas o credenciales. Revisar que dist/ solo incluya salidas permitidas.

## Cierre pendiente

Registrar revisión, huella de entradas, capturas y resultado.json. Contrastar estética, foco, controles, movimiento y peso con las referencias. Solicitar revisión independiente según el riesgo del cambio real. Repetir las pruebas afectadas tras corregir. Un fallo obligatorio impide cerrar. Para revertir una entrega futura, restaurar solo los archivos de Café Pako correspondientes a la última versión aceptada y reconstruir. Joe valida la versión y decide por separado cualquier publicación.
