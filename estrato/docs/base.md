# Referencia de VÉRTICE

Partida limpia 5cb36bd de TonyJoe29/paginas-web, sin cambios en vertice. Desde la raíz del catálogo se ejecutaron `npm test` (16/16), `npm run evals` (registro histórico, 11/12 base y 12/12 con criterios web, sin agentes nuevos en esa ronda) y `npm run verify -- vertice` (40 vistas, 30 comprobaciones, 86 enlaces, cero errores). En movimiento reducido la portada mostró 266 fotogramas observados sin animaciones activas.

Ejecución a6b70ff4-abc4-4f12-a0fb-2efa4799e037, huella 56c44be04d35c32a3ab0b3dadd48d6d10d68641ade455c811b50c46423d17fc7. De 2026-12-13T03:23:19.813Z a 03:24:10.350Z (50,54 s). Node v22.12.0, Chromium 149.0.7827.55 sin interfaz, bucle local, DPR 1, sin límites simulados de CPU o red. Paquete de 43 archivos, 13999 bytes JS + CSS, mayor imagen de 399396 bytes.

| Portada | JS | LCP ms | CLS | Bytes de carga |
|---|---|---:|---:|---:|
|1440 × 900|Sí|236|0|673614|
|768 × 1024|Sí|152|0|448794|
|390 × 844, movimiento reducido|Sí|172|0|448794|
|390 × 844, movimiento reducido|No|—|—|445049|

La comparación se limita a la carga inicial de / por vista. Una muestra por combinación, antes de forzar las imágenes diferidas y del recorrido. Bytes según transferSize de navegación y recursos. Los máximos del sitio fueron 236 ms y 0. El alcance de 10 rutas difiere del de ESTRATO. El tiempo del verificador y los valores de laboratorio no aíslan el efecto del taller ni predicen datos de campo.
