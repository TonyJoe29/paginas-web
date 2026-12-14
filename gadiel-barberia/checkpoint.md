# Entrega comercial · Gadiel · 13 de diciembre de 2026
**Apta para demostración local. Publicación pendiente de autorización y verificación del canal.** Piloto comercial no controlado. Sin variante equivalente preparada ni juez ciego, no cabe atribuir mejoras a V0.2. Global Stack FROZEN.

## Propuesta para Gadiel
Una persona que llega por primera vez puede comparar las tres opciones, calcular si necesita media hora o una hora y ubicar el local en Bernardo Vázquez 317. Esa información permanece disponible aunque falle la agenda. Cuando se confirme una ficha operativa, la página podrá dirigir allí a quienes ya sepan qué pedir. Booksy conservaría la elección del profesional, la hora y la confirmación. No se promete transferir la selección sin soporte verificado.

Antes de entregar al propietario, confirmar la URL vigente y probar la llegada sin reservar. Acordar canal alternativo, teléfono público, domicilio y colonia, domingo y festivos, precios finales en MXN, duración, alcance de cada servicio y equipo. Verificar nombre, rótulo, perfil social, licencia y consentimientos de cada foto. Obtener aprobación de contenido, dominio, privacidad, alojamiento y publicación por separado. Hasta entonces conservar aviso, bloqueo de envíos y noindex.

Estimación de producción con originales listos y sin integrar API, 12–20 h. Validación de contenido y permisos 2–4 h, adaptación visual 4–6 h, enlace y contingencia 2–3 h, pruebas en dispositivos, accesibilidad y preparación de salida 4–7 h. Excluye sesión fotográfica, dominio, alojamiento y tarifas de terceros. Mantenimiento estimado 30–60 min al mes para revisar destino, tarifas y datos. Revisar también antes de festivos y ante cambios. Actualizar filas y atributos datetime en sitio/index.html, revisar escala de 30/60 en carta.js y estilo.css, actualizar casos de pruebas y ejecutar de nuevo la verificación. Si falla el destino retirar la acción externa.

## Verificación
Base d3c3dfd, Node 22.12.0, Chromium 149.0.7827.55. Desde raíz Git ejecutar `npm run verify -- gadiel-barberia` según [README](README.md). Una ejecución por versión en copia temporal. La huella SHA-256 de entradas y tiempos UTC constan en [resultado](evidencia/resultado.json). El día UTC siguiente corresponde a la tarde del 13 en Mazatlán.

- Inicial e02b73fa, 248 ms de LCP máximo y CLS 0,014. [Antes a 320](evidencia/antes-320.png) dejaba dos remates aislados. Se acortó la instrucción, equilibró el título, separaron destellos y retiró la flecha de salida. La escala dependía del texto literal. Ahora usa duración semántica y se comprueba el ancho final.
- Final 378c48d6. [Navegador](evidencia/browser.json) y [recorridos](evidencia/recorridos.json), cinco vistas, diez verificaciones de anclas y seis controles sin errores. LCP máximo 136 ms, CLS máximo 0,0132, presupuestos 2500 ms y 0,1. Paquete 11.596 B, incluidos 5.498 B de JS y CSS, 3.053 B de SVG excluidos del contador raster y 3.045 B de HTML. Muestras locales, sin inferencia de mejora de velocidad.
- [Escritorio](evidencia/1440.png), [tableta](evidencia/768.png), [móvil](evidencia/390.png), [320](evidencia/320.png) y [sin JS](evidencia/390-sin-js.png). Sin desborde. A 320 × 700 la acción requiere desplazamiento, con precios antes del pliegue. Sin JS permanece la consulta informativa.
- [Foco](evidencia/foco.png), [elección de una hora](evidencia/completo.png) y [cierre](evidencia/cierre.png). Tab y flechas, Enter, Escape y botón de retorno con foco restaurado. Cada servicio conserva resumen, sin cookies. Transición interrumpida de hasta 220 ms, cero activas con reducción durante 15 fotogramas. Anchuras observadas 50 %, 50 %, 100 % en ambos modos.
- Servidor efímero 127.0.0.1 con cinco archivos permitidos, 404 al pedir código del servidor y 405 en POST sintético vacío. Navegación limitada a GET local, CSP sin conexión ni formularios. Sin citas, envíos comerciales, rastreo ni publicación.
- Director nativo y autor de suites separado. Revisión independiente de diseño, seguridad y código sobre la primera versión, retomada tras interrupción de créditos. Dictámenes aptos para demo. Responsable integró observaciones y revisó la segunda versión, movimiento, rendimiento y E2E. Sin juez independiente adicional de esos últimos tres perfiles. Sin dispositivos físicos, lectores de pantalla, otros motores ni sesiones de usuarios.

## Valoración profesional
[Rúbrica creativa](../web/creative-director/EVALUATION.md), notas sobre 10. Juicio del responsable con evidencia local, sin puntuación de eficiencia por falta de presupuesto comparable y contabilidad de coste.

| Dimensión | Nota | Puntos | Fundamento |
|---|---:|---:|---|
| Adecuación | 8 | 20/25 | Tarea y tres tarifas contrastadas en índice, vigencia pendiente |
| Identidad | 8 | 16/20 | Peine funcional, identidad gráfica sin aprobación |
| Composición | 8 | 12/15 | Jerarquía estable, acción bajo pliegue pequeño |
| Conversión potencial | 6 | 9/15 | Simulación completa con salida, destino inactivo |
| Recursos | 9 | 9/10 | Gráficos propios ligeros, falta fachada |
| Experiencia | 8 | 8/10 | Recuperación y teclado verificados, sin usuarios |
| Eficiencia | P | — | Sin medición comparable |

Parcial 74 de 95 evaluables. En la [rúbrica comercial del catálogo](../web/MAZATLAN.md), dirección de arte 15, originalidad 5, fidelidad 7,5, UX 5, utilidad 5, movimiento 10, ingeniería 10, rendimiento 10, accesibilidad 2,5 y función 5. Parcial 75 de 75 observables. Pendientes reconocimiento sin marca, fidelidad primaria, usuarios, impacto y lectura asistida. Sin extrapolación a ventas ni aprobación de producción.

Aprendizaje local. Verificar la ficha directa además del índice evitó ofrecer una reserva inoperante. Conservar ambas observaciones y volver a contrastarlas al recibir un destino confirmado.
