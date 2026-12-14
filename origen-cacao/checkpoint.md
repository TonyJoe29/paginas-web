# Cierre · 13 de diciembre de 2026 en México
Demo local de [la ficha](proyecto.md) sobre main 67d15c3, sin publicación. Implementación y revisiones limitadas a origen-cacao. [Resultado y huella SHA-256](docs/final/resultado.json), [navegador](docs/final/browser.json), [recorridos](docs/final/recorridos.json). Fechas JSON en UTC. Node 22.12.0, Chromium 149.0.7827.55. Desde el catálogo npm test pasó 16/16. npm run evals validó el registro histórico 11/12 y 12/12, ajeno a la puntuación del piloto. npm run verify -- origen-cacao pasó cinco vistas, 21 enlaces comprobados por vista y modo en conjunto, siete recorridos y cero errores. Paquete de 13 archivos, JS + CSS 11 530 B, imagen máxima 344 226 B.

| Vista | LCP ms | CLS | Transferencia inicial B |
|---|---:|---:|---:|
|1440×900|220|0|702 921|
|768×1024|160|0|302 221|
|390×844|168|0|302 221|
|320×640|152|0|302 221|
|390×844 sin JS|—|—|298 503|

Una muestra local por vista, contextos nuevos, DPR estándar, ventana inicial de observación de al menos 350 ms tras fuentes. Sin simulación de red lenta, dispositivo físico, lector de pantalla, INP de campo, prueba con clientes ni certificación WCAG. El control sin JS verifica ingredientes y proceso. Movimiento reducido observado durante 19 fotogramas, sin animaciones activas.

## Ciclo de corrección
Adaptación local inspirada en Lauren Tan. Se agotaron las tres rondas previstas tras la primera implementación y se cumplieron los controles.
1. [Primera ejecución bloqueada](docs/antes/resultado.json). La captura a 390 sin JS esperaba requestAnimationFrame dentro de la página y perdió contexto. Captura directa para esa condición. El revisor de rendimiento detectó 1 344 464 B a 1440 en [el registro parcial](docs/antes/browser.json). Diferir srcset de dos imágenes inactivas hasta elegir y conservar versiones de 560 px. Segunda ejecución 168a06a1 con cinco vistas y siete recorridos aprobados. La transferencia inicial final baja un 48 % en escritorio, con coste de solicitar alta resolución al elegir.
2. Revisión visual de [320 anterior](docs/antes/320.jpg) y [390 anterior](docs/antes/390.jpg). El botón quedaba cortado y Proceso desaparecía. Compactar la portada, reordenar cabecera y avisar de la simulación antes de agregar. El revisor de movimiento midió el selector en 704, 729 y 704 px. Superponer descripciones en una misma celda estabiliza la altura. Inversión intermedia observada con opacidades 0.315 y 0.685, retorno 1 y 0. El revisor de código contrastó la compra de $275 y sugirió probar la última resta y el regreso al catálogo. Añadidos ambos casos, selección de segunda ficha y regresión geométrica. [Ejecución intermedia](docs/antes/intermedio.json).
3. CLS de 0.0645 a 768 en la tercera ejecución. Separar estilos sin scripts en lectura.css para reservar los controles desde el inicio. En móviles bajos poner las dos flechas junto al botón. [Resultado a 320](docs/final/320.jpg) con selector estable en 551.89 px y botón completo hasta 598.39 px. Verificación final por el responsable en copia temporal nueva. El revisor funcional inspeccionó la segunda ejecución, los otros tres la primera. No se presupone aprobación independiente de la última versión.

## Juicio creativo del responsable
Rúbrica web/creative-director/EVALUATION.md. Evaluación abierta, sin cegar. No mide conversiones.

| Dimensión | Nota /10 | Peso | Motivo |
|---|---:|---:|---|
|Adecuación comercial|9|25|Sabor, receta, peso y coste conectados. Necesidades inferidas|
|Identidad y diferenciación estructural|8|20|Sello, secuencia sensorial y comparación. Pliego dividido familiar|
|Composición|8|15|Jerarquía y recortes revisados. Foto repetida en catálogo|
|Potencial de conversión|9|15|Camino reversible y total visible. Sin ventas reales|
|Recursos|8|10|Serie propia y tamaños adaptativos. Imagen principal supera objetivo creativo inicial de 250 kB|
|Experiencia|8|10|Teclado, interrupción y alternativa estática. Sin validación humana|
|Eficiencia|7|5|Sin dependencias de ejecución, cuatro pasadas y generación de cuatro tomas. Coste exacto desconocido|

Total ponderado 83.5/100, siete dimensiones cubiertas. Relato de producto valorado en adecuación e identidad, interacción y accesibilidad en experiencia. Rendimiento según tabla técnica. Mantenibilidad favorable para tres productos por catálogo único, limitada para una colección variable por selectores y número fijo.

## Retrospectiva
V0.3 aportó criterios explícitos para contrastar siluetas sin marca, seleccionar técnicas y convertir el salto del control en una regresión. La cabecera nativa siguió en V0.2, la ruta sin scripts falló inicialmente y la primera carga desperdició bytes. Sin control A/B no se puede separar el efecto de una herramienta. Stitch, 3D y motores de desplazamiento quedaron fuera. Próximo experimento propuesto para otra cata, comparar con participantes la elección mediante porcentaje solo frente a tres momentos sensoriales. No extrapolar a una compra orientada exclusivamente por precio. Sin correcciones de gusto del usuario ni preferencias persistidas.