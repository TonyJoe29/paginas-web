# Controlled experiment — Creative Director V0.1

Estado: diseñado, no ejecutado. No sustituye web/evals ni la rúbrica retrospectiva de web/MAZATLAN.md. Las versiones revisadas de tacos-luis-del-verde y kaizen-pilates están documentadas al 13-12-2026; ya incorporan fuentes, opciones y revisiones, por tanto son referencias históricas, no prueba causal de un nuevo agente. No reescribirlas ni reutilizar sus datos en otro cliente.

## Hipótesis y preparación
H1: separar estrategia creativa de implementación mejora adecuación al negocio, diferenciación estructural y CTA sin reducir fidelidad/accesibilidad ni disparar coste. H0: no hay mejora significativa o los recursos extra no se justifican.
Elegir dos briefs de sectores distintos (pueden ser los dos existentes bajo copias desechables y sin ver sus diseños durante la generación, o nuevos briefs sintéticos); para probar transferencia, añadir posteriormente un caso reservado sin assets. Antes de correr, fijar entradas, licencia, objetivo, tarea, modelo/parámetros disponibles, revisión, presupuesto equivalente y criterios. Mantener idéntica información y assets autorizados entre variantes. No usar salida A como entrada B.
A: workflow actual (no eliminar sus controles ni investigación previa). B: mismo workflow + Director Creativo nativo y documentación. No activar herramientas nuevas simultáneamente. Después evaluar Marketing Skills e Impeccable por separado contra B. Aleatorizar etiquetas; juez independiente no sabe cuál es cuál. Si no es posible cegar, declarar.

## Rúbrica creativa (separada de la técnica)
Cada dimensión 0–10; anclas 0 ausente/inservible, 5 parcial/adecuado con limitaciones, 10 excelente y justificado. Registrar evidencia y motivo por dimensión. Desconocido = P, publicar cobertura y puntos parciales sin extrapolar.

| Dimensión | Peso | Evidencia |
|---|---:|---|
| Adecuación al negocio | 25 | Oferta, objetivo, persona, tareas y barreras contrastadas con brief |
| Identidad y diferenciación | 20 | Hero, arquitectura, secciones y narrativa comparadas; prueba sin nombre/marca |
| Composición visual | 15 | Capturas reales desktop/mobile, jerarquía, legibilidad y coherencia |
| Potencial de conversión | 15 | Acción y destino reales/permitidos, tarea completada en entorno local, fricción y claridad; sin ventas atribuidas |
| Aprovechamiento de recursos | 10 | Procedencia y derechos, selección, fallback y peso |
| Experiencia del usuario | 10 | Tarea sin ayuda, pasos/errores, foco/mobile, no afirmar pruebas con humanos si solo juez |
| Eficiencia de ejecución | 5 | Tiempo, contexto/tokens si disponibles, intervenciones, costes |

Puntos por dimensión = nota / 10 × peso. Informar totales comparables solo con cobertura igual; no rellenar datos ausentes. Medir estructura: secuencia de funciones por sección, tipo de hero, prioridad y destino CTA, patrón de navegación, proporción visual/texto, confianza y narrativa. Diferencia de color sola no cuenta. Originalidad sin pérdida de utilidad.

## Condiciones propuestas para V0.1 (fijar antes de corrida)
- Obligatorios: fidelidad/recursos legales, cero envíos externos ni datos sensibles, criterios de aceptación vigentes, pruebas aplicables sin regresión crítica. Prototipo identificado como no oficial si corresponde.
- Señal de éxito: B mejora al menos 10 puntos de 100 sobre A en promedio con cobertura comparable >=80%; mejora en adecuación o diferenciación en ambos casos; no empeora más de 1/10 en accesibilidad/UX ni falla controles obligatorios. Es umbral experimental provisional, no benchmark; informar sensibilidad y diferencias por caso.
- Esfuerzo máximo sugerido: hasta 1.5× tiempo/esfuerzo de A, registrar tokens/coste si disponibles y no inventar métricas. Si no medibles, conclusión parcial. Si se supera, justificar o simplificar; mismo presupuesto inicial por variante.
- No promoción permanente con dos demos: repetir en caso reservado y revisar riesgos; no afirmar ventas/conversión con proxies.
- Fracaso: no mejora, layouts intercambiables, falsa evidencia, regresión, sobrecoste no justificado o necesidad de permisos adicionales. Volver al flujo existente, conservar hallazgos.

## Evidencia reproducible
Registrar modelo/versiones disponibles, fecha, commit y hashes de inputs, etiquetas y asignación separada del juez, prompts, outputs, capturas locales aprobadas, medidas y condiciones. Consultar web/README.md para adaptadores, no reutilizar scripts sin revisar; evitar modificar evidencias anteriores. Usar copia temporal y datos sintéticos, Playwright local, sin tráfico externo.
No inventar resultados. Si solo se permite definir documentación, marcar ensayos pendientes. Registrar decisión Radar TRIAL/ADOPT/HOLD con justificación. Rollback: revertir commit local del agente y enlaces/activación nuevos, sin tocar otros clientes ni Global Stack.
