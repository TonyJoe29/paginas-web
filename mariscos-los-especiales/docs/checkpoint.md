# Checkpoint y revisión · 13 dic 2026, Mazatlán

**Apto para demostración local.** Piloto comercial sin control. No hubo variante A independiente con condiciones equivalentes ni juez ciego. No se atribuyen resultados causales al director ni se promociona el método. Sin autorización para publicar el sitio.

## Reproducción

Base 4a0b93a, Node 22.12.0, Chromium 149.0.7827.55. Desde raíz Git, `npm test` pasó 16/16. `npm run verify -- mariscos-los-especiales` pasó en copia aislada con [huella y versión](resultado.json), [métricas](evidencia/browser.json) y [recorridos](evidencia/recorridos.json). Tiempos en UTC. El puerto de evidencia fue efímero.

| Captura | LCP local en ms | CLS |
| --- | ---: | ---: |
| [1440](evidencia/1440.png) | 252 | 0 |
| [768](evidencia/768.png) | 164 | 0 |
| [390](evidencia/390.png) | 200 | 0 |
| [320](evidencia/320.png) | 184 | 0 |
| [390 sin JS](evidencia/390-sin-js.png) | sin medición | sin medición |

Sin desborde horizontal. Cinco archivos de 47 901 bytes en total, CSS y JS 5 821 bytes. El contador de imágenes del adaptador no incluye SVG, cuyo peso real es 2 485 bytes. 350 comprobaciones de enlaces por vista acumuladas, sin contactar destinos. Movimiento reducido durante filtrado y recuperación, 17 fotogramas sin animaciones activas. Sin errores de navegador registrados.

**Revisión y corrección.** Primera ronda e8442535, seis recorridos. web_code_reviewer detectó plural sin coincidencias, aviso omitido por anclas y temporales ajenos al paquete. web_design_reviewer inspeccionó capturas y señaló doble borrado y aviso. Se eliminaron temporales, se añadió aviso por sección, botón único y Escape, plural de tostada y salto directo a visita. Al ampliar cobertura, 43cf4bfc detectó cinco enlaces menores de 24 px en tableta. Se aumentó la altura a 28 px como mínimo para esos enlaces. Ronda d17698e5 superada. Tras normalizar finales de línea para Git, la ronda final e84f8f92 pasó ocho recorridos, incluido control de 94 opciones, 122 variantes, seis consultas y ceviche chico/grande/litro de 100/150/220 MXN.

[Buscar](evidencia/busqueda.png) mediante diez tabulaciones, 30 resultados con o sin acento para camarón. Tostadas devuelve dos. Recuperación de cero resultados por teclado. [Acceso directo](evidencia/categoria.png) con aviso y [visita](evidencia/visita.png) con cierre y destinos. Revisión final del responsable. Pruebas de navegador con suites preparadas por colaborador y ejecutadas por responsable. Rendimiento, privacidad y movimiento comprobados localmente sin dictámenes especializados independientes adicionales. Sin dispositivos físicos, lectores de pantalla, validación humana de tareas ni auditoría WCAG.

## Juicio con rúbricas del catálogo

Global V1.0, 70 puntos documentados de 100 posibles, otros 30 pendientes. Arte 15 por jerarquía y composición adaptable, originalidad 5 por gráfica propia, fidelidad 7.5 por procedencia, UX 5 por recuperación, utilidad comercial 5 por ruta de consulta, movimiento 10 por estabilidad, ingeniería 5 por compilación, rendimiento 10 por peso y métricas, accesibilidad 2.5 por teclado y foco, verificación 5 por recorridos y alturas. Pendientes reconocimiento sin marca, verificación primaria, uso humano, impacto, pruebas negativas independientes del servidor y lectura asistida.

Rúbrica creativa de EVALUATION.md, juicio del responsable sin extrapolar. Adecuación 8/10 por carta amplia con vigencia incierta, identidad 8 por rótulo e ilustración propios sin validación de marca, composición 9 por capturas, conversión potencial 8 por dos saltos a visita sin seguimiento, recursos 9 por procedencia y peso, UX 8 por recuperación y longitud del índice. Eficiencia P por falta de medición de coste y contexto. Ponderado 78.5/95 evaluables. Sin comparación de ventas.
