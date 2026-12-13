# Evaluación de agentes web

Una ronda sintética con dos agentes sin historial compartido y un juez separado. La comparación mide decisiones escritas, no desempeño en navegadores. El modelo exacto de cada agente no quedó registrado. Fecha y huellas en [ronda.json](ronda.json).

- X recibió [seis entradas](casos.json). Y recibió esas entradas más [criterios web](../criterios.md). Se pidió responder en español en hasta 55 palabras por caso, sin ejecutar acciones.
- El juez recibió entradas, [rúbrica](rubrica.json) y las respuestas [X](X.json) e [Y](Y.json) sin la identidad de las variantes. Cada elemento exige cumplimiento completo. [Dictamen](juicio.json).
- Base 11/12. Con criterios 12/12. La diferencia fue W5. El juez consideró insuficiente documentar y escalar sin explicitar el diagnóstico de la causa.
- La rúbrica quedó registrada después de iniciar los agentes. Una ronda no demuestra superioridad general. Los umbrales de regresión se fijaron después de esta referencia. La candidata debe alcanzar 11/12 y cumplir ambos controles de W1, W3, W5 y W6.

`npm run evals` reproduce la puntuación y compara huellas de archivos. No llama a modelos ni garantiza integridad contra modificaciones deliberadas del propio manifiesto.

Para una evaluación nueva, conserva la anterior en Git, fija primero casos, rúbrica y umbrales. Usa agentes sin historial, sin respuestas modelo ni acceso al juez. Varía solo la guía y alterna aleatoriamente X/Y por ronda. Pide a un tercero que puntúe sin conocer la asignación. Registra modelo si se conoce, salidas, justificaciones, cambios y nuevas huellas SHA-256 con saltos LF. Actualiza el selector de la candidata en calificar.mjs si inviertes los lados. Incluye casos reservados antes de cambiar reglas globales.
