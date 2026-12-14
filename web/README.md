# Revisión de sitios web

Adaptación de las revisiones especializadas de [Everything Claude Code](https://github.com/worldflowai/everything-claude-code/tree/432485ba6b92c14fb357276a98957f348bcff9ee) y del taller de HQ. El ciclo de corrección, las evaluaciones y los controles son una implementación local del enfoque solicitado. No se comprobó fidelidad literal a material de Lauren Tan.

## Ejecución

Usa Git y Node 22 o superior desde la raíz del catálogo. Las pruebas del sitio requieren Playwright con Chromium. Se probó Playwright 1.61.0. El adaptador busca PLAYWRIGHT_PATH, el módulo instalado y finalmente la caché local conocida de Windows. Para otro equipo indica la ruta absoluta del módulo disponible en PLAYWRIGHT_PATH. No se necesita un servidor previo.

| Comando | Resultado |
|---|---|
| `npm test` | Controles autónomos con entradas sintéticas, sin navegador |
| `npm run evals` | Comprueba integridad y puntuación de la [ronda documentada](evals/README.md) |
| `npm run verify -- vertice` | Construye y prueba solo esa demo desde una copia nueva |
| `npm run verify:review` | Encadena los tres pasos anteriores para la entrega de VÉRTICE |

La consola indica el directorio temporal. Conserva resultado.json con revisión Git de partida, SHA-256 de las entradas reales, fase y métricas. En pruebas/evidencia quedan browser.json, recorridos.json y capturas. Las horas usan UTC. La huella identifica archivos del sitio, incluso cambios sin commit. Guarda solo el resumen revisado en el checkpoint, nunca datos personales. La evidencia temporal puede eliminarse después de revisarla.

## Asignación de revisión

Abre el repositorio como proyecto de Codex. Las definiciones están en [.codex/agents](../.codex/agents/) y la habilidad [web-verify](../.agents/skills/web-verify/SKILL.md) coordina el cierre. Usa los perfiles adecuados al cambio. Cada encargo debe especificar sitio, ruta, criterio, revisión de partida y evidencia solicitada.

| Perfil | Cuándo usarlo | Evidencia |
|---|---|---|
| web_code_reviewer | Lógica, rutas, integración | Reproducción, diff y pruebas de regresión |
| web_security_reviewer | Datos, formularios, permisos o entrega | Entrada, destino, denegación y exposición |
| web_e2e_runner | Recorridos visibles | Ejecución local con datos sintéticos y primer fallo |
| web_design_reviewer | Identidad, navegación, accesibilidad | Capturas, foco, recorte y criterio de conversión |
| web_motion_reviewer | Cambios de escena o animación | Estados intermedios, interrupción y movimiento reducido |
| web_performance_reviewer | Activos o cambios de carga | Bytes, LCP, CLS y variación por ventana |

Cinco perfiles solicitan solo lectura. E2E solicita escritura limitada al espacio de trabajo para su ejecución temporal. La existencia de los TOML no prueba que se hayan ejecutado los seis perfiles. Si el cliente de Codex no los ofrece, aplica el mismo alcance manualmente y registra esa limitación.

## Ciclo de corrección

1. Contrasta la petición con el checkpoint, la versión y los [criterios](criterios.md). Intenta reproducir antes de editar.
2. Registra criterio, paso, resultado anterior y riesgo. Corrige una causa y repite el caso y las regresiones aplicables. Tras dos fallos idénticos, detén el reintento y diagnostica.
3. Compara resultados. Un control obligatorio fallido bloquea el cierre. El responsable integra el dictamen independiente y registra qué queda pendiente, incluidos los límites de las medidas.
4. No publiques ni envíes nada por superar las pruebas. La autorización de entrega es independiente.

## Controles y límites

El ejecutor acepta un nombre de carpeta simple, copia solo entradas declaradas, rechaza enlaces de archivos y busca nombres sensibles y patrones de credenciales. Pasa un conjunto reducido de variables de entorno. Comprueba tipos, CSP de la demo, noindex, presupuestos y rutas. Abre un servidor efímero en 127.0.0.1 y contrasta los identificadores de ambas suites. Los contextos de navegador bloquean service workers y peticiones distintas de GET local. Los enlaces se evalúan por ventana y modo JS. Se observa movimiento reducido durante las interacciones.

Estos controles tienen alcance local. No aíslan scripts arbitrarios, no detectan toda información sensible y no protegen ramas remotas. Revisa los scripts antes de ejecutarlos. No uses este adaptador sin adaptar su política para sitios reales con formularios, terceros o indexación. Las mediciones no sustituyen una auditoría de accesibilidad ni datos de usuarios reales.

## Otro proyecto web

Crea una carpeta hermana de vertice. Conserva su propia especificación. Las instrucciones y perfiles del catálogo son compartidos. Para una demo estática compatible adapta [web.json](../vertice/web.json) con entradas, rutas, presupuestos y nombres de comprobaciones propios. El adaptador actual requiere build.mjs que genere dist, server.mjs que reciba WEB_TEST_PORT y anuncie su URL por IPC, y dos suites en pruebas que consuman WEB_TEST_URL y WEB_RUN_ID. Consulta [el contrato de evidencia](controles.mjs) y los ejemplos en vertice/pruebas. Ejecuta `npm run verify -- nombre-del-sitio`. Para otra tecnología, conserva las revisiones y crea su adaptador específico sin presuponer compatibilidad.

## Creative & Branding Stack V1.0

Para nuevas direcciones aplica [Master Prompt V4.6](creative-director/PROMPT_CODEX_V4.6.md). Para decisiones de marca o interfaz sigue el [flujo maestro](creative-director/README.md) y la [matriz](creative-director/WORKFLOW.md#matriz-de-activación). Los dos roles creativos permanecen en TRIAL. Para diseño incluye los [criterios locales de Vercel](#revisión-de-diseño-con-vercel) en el encargo independiente. Verificar el resultado implementado por separado.

## Revisión de diseño con Vercel

Selección local del [registro fijado](creative-director/TOOL_RADAR.md#vercel). El responsable entrega al revisor estos criterios y las rutas permitidas. Inspeccionar código y reproducir el estado pertinente. Clasificar incumplimiento del contrato, recomendación o pendiente.

- Distinguir navegación de acción con HTML semántico. Comprobar nombres de iconos y opciones repetidas por separado, orden de encabezados, salto al contenido, alternativas de medios y foco visible libre de superposiciones.
- Probar etiquetas, pegado, autocompletado adecuado, espera, error asociado, anuncio de cambios y retorno sin perder datos. Ofrecer alternativa a arrastre y recuperación de acciones destructivas.
- Ensayar zoom, contenido vacío y largo, recortes, dimensiones reservadas, prioridad de imagen principal, formatos locales y retorno con historial sin exponer datos en la URL.
- Interrumpir movimiento y probar reducción, pausa y alternativa estática. Evitar transiciones indiscriminadas. Conservar idioma y voz del cliente. No imponer convenciones editoriales inglesas, librerías, precargas externas ni atajos de framework.
- Entregar archivo y línea → acción y ventana → observado frente a esperado → impacto y repetición. Una comprobación estática deja pendiente el comportamiento real.
