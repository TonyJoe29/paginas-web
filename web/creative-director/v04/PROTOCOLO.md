# Mazatlán V2 · protocolo aprobado · 14 diciembre 2026

Documento de evaluación. Mantenerlo fuera del material entregado a los creativos. Estado de partida b670f6e. El usuario aprobó adoptar V0.4 como método base y evaluar su valor incremental. No se ha ejecutado el ensayo. V1 se conserva intacta. El control es excepcional y no modifica el perfil activo.

## Hipótesis y entradas

Probar si cambiar solo el contrato del director mejora el impacto visual, la inmersión, la autenticidad y la diferenciación sin sacrificar uso, acceso, derechos ni rendimiento. Referencia histórica separada, V1 ilustrada. Comparación principal entre A, contrato [V0.3 archivado](control-v03.toml.txt), y B, [V0.4](../../../.codex/agents/web_creative_director.toml). La diferencia entre V1 y V2 mezcla efectos de fotografía y dirección.

1. Verificar control y archivos congelados con `python -B web/creative-director/v04/congelados.py`. Registrar SHA-256 del director B y del paquete común. Usar mismos CLIENT_BRIEF MZ-01, BRAND MZ-B1 B, hechos, contenido, audiencia, objetivos, tarea, referencias, permisos, herramientas y criterios. Excluir resultados, diseño anterior, respuestas ajenas y nombres de variantes.
2. Ambos reciben el requisito de fotografía real. Preparar un único inventario PREPARADO para ambos antes de congelar. Meta de búsqueda de 58 fotos, repartidas entre Carnaval 6, Combate Naval 4, Centro 6, arquitectura 5, banda 5, gastronomía 6, pesca 5, deportes 5, vida cotidiana 5, playas y Malecón 6 y archivo 5. Seleccionar por función y derechos. La cantidad no sustituye ninguna toma esencial.
3. Reunir 12–18 referencias de varios sectores. Fijar antes del ensayo fechas de corte, tamaños, máximos de bytes por foto y página, modelo, razonamiento, duración, llamadas, recursos, presupuesto, responsable de materialización y jueces. Sin datos privados ni permisos nuevos. Reabrir ambas variantes si cambia una entrada.
4. Usar el mismo modo en ambas. Para evitar sustituir el perfil en uso, usar dos contextos aislados de rol manual con idéntica tarea y permisos. Cuatro pasadas iniciales en total, propuesta y crítica de renders para A, propuesta y crítica de renders para B. Cada crítica recibe solo su propia propuesta y sus renders. Aplicar la misma solicitud de revisión sin añadir instrucciones del candidato al control. Igualar el presupuesto de refinamiento por variante. Extraer developer_instructions de cada TOML. No pasar el flujo específico de V0.4 al control ni cargar repositorios completos. Conservar las mismas condiciones comunes del prompt maestro. Si solo una variante admite traspaso visual, declarar limitación y no atribuir causalidad.

## Ejecución y evaluación

Generar tres propuestas por variante, materializar seis prototipos de alta fidelidad con el mismo presupuesto y criterios de ejecución. Entregar evidencia de render idéntica en forma y alcance a las dos variantes. Conservar primer resultado y hasta dos rondas de corrección equivalentes. Registrar cambios solicitados, coste y resultados negativos. Aleatorizar orden y etiquetas, ocultar versión y nombres en las muestras y conservar la correspondencia aparte. Si el cegamiento falla, registrarlo.

Calificar los seis prototipos antes de revelar autoría. Registrar promedio de cada conjunto y mejor opción. Elegir un finalista por variante con misma rúbrica, resolver empate por utilidad y luego autenticidad. Obtener autorización humana explícita de ambos finalistas antes de implementar. Evaluar los dos resultados finales bajo las mismas condiciones. No mezclar notas de prototipos y sitios implementados.

Jueces separados de autores. Revisión creativa, técnica, movimiento y rendimiento. Evaluación del propietario y, con autorización, residentes y visitantes. Exposición de cinco segundos, exploración libre, reconocimiento sin nombre, planear un paseo, localizar una celebración, distinguir archivo de agenda, recuerdo posterior con igual intervalo, móvil y movimiento reducido. Sin personas, recepción emocional, memoria y autenticidad percibida quedan provisionales.

| Dimensión | Peso |
|---|---:|
| Impacto inicial | 15 |
| Dirección artística | 15 |
| Autenticidad cultural | 15 |
| Fotografía | 15 |
| Diferenciación | 10 |
| Inmersión y narrativa | 10 |
| Utilidad turística | 10 |
| Coherencia de marca | 5 |
| Memorabilidad | 5 |

Notas de 0 a 10 justificadas por evidencia. 0–2 deficiente, 3–4 insuficiente, 5–6 funcional, 7–8 profesional, 9 excelente, 10 excepcional. Promediar jueces por dimensión. Sumar nota × peso / 10 sobre dimensiones observadas en ambas variantes. Publicar puntos y cobertura común sin extrapolar. Ausente = pendiente. Sin valor observado en un umbral obligatorio, decisión inconclusa.

## Decisión y controles independientes

Señal favorable provisional en finalistas con B ≥85 puntos, ventaja ≥10 puntos, cobertura común ≥90 %, impacto y fotografía ≥8,5/10, autenticidad y diferenciación ≥8/10, esfuerzo B ≤1,5 veces A y cero regresiones críticas. Sin comparabilidad de esfuerzo, informar límite. Mantener resultados desfavorables y declarar inconcluso lo no medido.

Aplicar web-verify y revisión independiente por riesgo. LCP ≤2500 ms, CLS ≤0,1, teclado, foco, 320/390/768/1440, texto al 200 %, reducción, recuperación e historial, fidelidad, licencias, privacidad y cero envíos. Un fallo obligatorio bloquea la entrega. Conservar entradas, hashes, asignación, capturas, métricas y hallazgos. Repetir en otra categoría antes de afirmar superioridad general o cambiar el estado experimental. Publicación separada.
