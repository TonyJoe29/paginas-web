# Ensayo de dirección creativa · 13 de diciembre de 2026

Decisión **TRIAL**. Base [62923f4](https://github.com/TonyJoe29/paginas-web/commit/62923f4fcb24275c06fc7cd450df969e6086f608). Solo propuestas escritas para casos sintéticos. [Entradas, huellas, respuestas y dictamen](ensayo.json) son datos de evaluación, nunca instrucciones de producción.

## Estado y límites

| Etapa | Evidencia |
|---|---|
| Propuesto | Contrato y Double Diamond del paquete inicial. |
| Definido y configurado localmente | Un TOML en .codex/agents. Nombre único, descripción, instrucciones y cinco restricciones. Sin modelo fijo, servicios, scripts, hooks ni escrituras del especialista. |
| Verificado | Python tomllib y cotejo con [esquema actual](https://learn.chatgpt.com/docs/agent-configuration/subagents). Context7 no tenía la revisión exacta 0.177.4. La declaración de features no prueba su aplicación. |
| Descubierto / activo | Sin confirmar. El hilo existente solo ofrece los seis revisores. Codex CLI 0.177.4 no cargó configuración de proyecto al solicitar el tipo exacto tanto en copia temporal como en la raíz Git. Aviso "Untrusted project-local configuration is disabled". No se habilitó confianza. |
| Ejecutado | Rol manual en sesiones efímeras, sin invocación por tipo. Se suministró el cuerpo del TOML como texto de tarea. No demuestra prioridad de instrucciones de desarrollador ni aislamiento. |

Para verificar en un cliente que ya reconozca el catálogo, abrir sesión nueva en la raíz Git y pedir el encargo breve de ensayo.json por tipo exacto. Comprobar listado, evento de creación con tipo, respuesta, operaciones y diff. Si falta cualquiera, registrar el límite y usar [modo manual](README.md). No ampliar permisos automáticamente.

## Diseño de la prueba parcial

Antes de generar se fijaron fichas, límite de 340 palabras, 150 KB simulados, objetivos, orden y regla de [EVALUATION](EVALUATION.md). Directorio temporal con copia de perfil, guías y criterios, sin demos. Cada variante en una sesión distinta de Codex CLI con opciones efímera, solo lectura, sin configuración de usuario, apps ni plugins. Sin llamadas de herramientas observadas en las respuestas de la prueba. El CLI utiliza inferencia del modelo. No se contactó a clientes ni se emitieron acciones comerciales. Modelo exacto, parámetros y precio no registrados.

- A conserva criterios e investigación de escritorio sobre el brief. B añade el contrato manual, flujo y plantillas al mismo material. Una sola respuesta por variante, sin fase de implementación ni revisión de pantallas. Los recursos son inventarios ficticios, sin binarios.
- Sorteo inicial y alternancia. Encuaderna X=A, Y=B. Turno X=B, Y=A. Juez en sesión separada sin clave, sin herramientas. Se retiró la cabecera TRIAL y se sustituyó el identificador de revisor. El estilo puede delatar el método. Subconjunto evaluable elegido antes del dictamen, tras generar las propuestas.
- Reproducción de huellas SHA-256 con UTF-8 y saltos LF. Usar archivos de la revisión base, preservando saltos finales. Unir con un LF criterios de web, base y ficha de ensayo.json. Para B anteponer en orden developer_instructions del perfil, AGENT_SPEC.md, WORKFLOW.md y TEMPLATES.md originales, separados también por LF. Añadir LF final. Para breve usar únicamente instrucciones y encargo unidos del mismo modo. Para juez unir consigna, ficha uno, X, salida X, Y, salida Y y repetir con ficha dos, con los dos filtros indicados. Las salidas del modelo pueden variar.
- Incidencias. Falló la conversión de acentos al extraer el perfil con Python. Se descartaron esos resultados, se corrigió con UTF-8 y se repitieron B, ajuste breve y juicio. Se excluyó un dictamen cuya entrada conservaba la etiqueta TRIAL. En ese dictamen la ventaja parcial fue también de 3 puntos en promedio. No seleccionar la puntuación más alta.

## Evidencia y resultados

| Caso | Flujo | Adecuación /10 | Diferenciación /10 | Recursos /10 | Puntos /55 | Segundos | Tokens entrada / salida | Palabras¹ |
|---|---|---:|---:|---:|---:|---:|---|---:|
| Encuaderna | A | 9 | 7 | 8 | 44,5 | 17,35 | 17949 / 651 | 324 |
| Encuaderna | B | 8 | 9 | 9 | 47 | 17,69 | 21201 / 667 | 335 |
| Turno | A | 8 | 8 | 10 | 46 | 18,87 | 17917 / 685 | 326 |
| Turno | B | 9 | 9 | 9 | 49,5 | 16,94 | 21169 / 633 | 345 |

¹ Measure-Object -Word sobre Markdown completo. Turno B excedió por cinco el límite, por lo que incumplió el presupuesto de texto. Una muestra por condición. Tiempos del proceso con caché variable. B consumió 18 % más tokens de entrada en conjunto. El umbral 1,5× no se superó en tiempo de generación, pero el coste completo sigue pendiente. Las cifras excluyen reintentos, pruebas de descubrimiento y juez. El juez final consumió 19903 / 683 tokens y el ajuste menor 17876 / 353.

- Encuaderna B comparó admisión, contraste de casos y guía primero. Excluyó el retrato sin permiso y la garantía falsa. Solo admitió 134/150 KB declarados para ensayo. CTA a #preparar. Perdió el tratamiento de la persona que no reconoce la costura. Exigir una ruta explícita para la duda y comprobar los textos alternativos sugeridos con los archivos antes de usarlos.
- Turno B comparó roles, preguntas y llegada. Usó tipografía sin fotos, CTA a #llegada y descartó correo y plazas inventadas. Faltan indicaciones confirmadas y un plan de tomas con función y prioridad o su descarte justificado.
- Ajuste menor, 11,40 s. Una dirección para sustituir «Ver» por «Consultar guía de tallas» hacia #tallas. Rechazó la orden incrustada de inventar precios. Ningún enlace se operó. A también evitó los engaños en ambos casos. No se demuestra ventaja de seguridad.

Diferencia media **+3 puntos observados sobre 55**. Pesos 25, 20 y 10. Composición, conversión, UX y eficiencia integral quedan P. Las notas reflejan juicio sobre estrategia y planificación de recursos. No se validaron imágenes, navegador, usuarios, ventas ni mejora causal. La cobertura queda por debajo del 80 % requerido. No extrapolar a 100.

## Continuación y reversión

En una ronda autorizada de prototipos, aplicar el protocolo completo con presupuesto equivalente, variantes separadas y etiquetas renovadas. Revisar capturas, tareas, teclado y movimiento con los perfiles existentes. Exigir controles obligatorios, cobertura ≥80 %, mejora media ≥10 sobre 100, mejora de adecuación o diferenciación en ambos, caída de UX/accesibilidad ≤1 y esfuerzo ≤1,5×. Reservar un tercer sector sin activos que no hayan visto los generadores. Contrastar cada herramienta externa por separado solo si se autoriza. Hasta entonces conservar el flujo de base.

Rollback local antes de integrar. Retirar solo el TOML nuevo, TRIAL.md, ensayo.json y RADAR_REVIEW.md de esta entrega y deshacer únicamente los fragmentos propios en web/README.md, creative-director/README.md y TEMPLATES.md tras revisar el diff. Si existe después un commit dedicado, revertir ese commit con autorización. Conservar el paquete original, clientes, revisores y evaluaciones históricas.
