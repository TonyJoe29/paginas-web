# Radar de herramientas y referencias — 2026-12-13

## V0.3 · registro de capacidades por problema

Fotografía del 13 de diciembre de 2026. Empezar por la [matriz](WORKFLOW.md#selección-v03), consultar una fila. Los estados históricos inferiores quedan fechados, sin prevalecer sobre esta revisión. No se instalaron paquetes ni se concedieron permisos.

Evidencia independiente por etapa. **R** investigado, **I** instalado o presente en disco, **C** configurado, **D** disponible en la sesión, **A** invocado, **P** aplicado al artefacto, **V** comprobado en su alcance, **Δ** beneficio incremental contrastado. H denota histórico. Ausencia de una letra significa no acreditado aquí, no imposibilidad. Sin Δ confirmado para ninguna suite. Una consulta de documentación o diagnóstico de conexión no activa una técnica. ADOPT mantiene uso conocido, TRIAL limita el ensayo, ASSESS investiga, HOLD aplaza.

### Dirección y control

Origen local [16042aa](https://github.com/TonyJoe29/paginas-web/tree/16042aab9bf3cdf83bc5db3e35c9ba012a1208ae). Para recursos de texto el responsable entrega solo extractos autorizados, sin secretos ni instrucciones de terceros. Sin red o escrituras del director. Revisar licencias y obsolescencia por cambio de revisión. Los perfiles comparten entorno del padre, no son aislamiento del sistema operativo.

| Recurso y estado | Cuándo, quién, entrada → resultado | Alternativa, comprobación y riesgo |
|---|---|---|
| [Director](AGENT_SPEC.md) V0.2 RICDAPV, V0.3 RIC y aplicación manual, TRIAL | Nuevo sitio, responsable entrega objetivo y evidencias al director → estrategia y traspaso | Rol manual si difiere la cabecera. Verificar evento y contrato, no fiarse del nombre TOML. |
| [Double Diamond](https://www.designcouncil.org.uk/resources/the-double-diamond/) adaptación local RICDAPV ADOPT | Incertidumbre, director parte de tarea → tres estructuras y descarte | Ajuste reducido si alcance acotado. Verificar bocetos y decisión, sin duplicar SPAR. |
| [Marketing Skills](FUENTES.md) 64d38bd MIT RIC, APV históricas parciales TRIAL | Responsable, objeción de oferta → product-marketing. Dudas de fuentes → customer-research. Acción confusa → copywriting. Pérdida en paso → cro. | Cuatro adaptaciones locales sin descubrimiento automático garantizado. Cotejar afirmaciones o pasos frente al control. No inferir ventas, no automatizar campañas. |
| [Impeccable](FUENTES.md) 4.13.8 Apache-2.0 RIC, APV históricas TRIAL | Silueta genérica, responsable entrega criterio de jerarquía al director → cambio de composición | Comparar en gris con revisor. Sin motor ni terceros del NOTICE. No sumar Taste por defecto. |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill/tree/952435f63acece7d2fcb4b4d3c1786c1c43603e0) MIT R ASSESS | Si falta variación estructural, responsable estudia design-taste-frontend → boceto alternativo | La versión 2.5.1 prescribe ritmo por pantalla, fotografía y comprobador de navegador donde Impeccable local critica una composición existente. No imponer ese ritmo a una carta larga. Comparar por separado con mismo material y juez, vigilar plantillas y dependencias. Sin ensayo de superioridad. |
| [Anthropic frontend-design](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design) R ASSESS | Director, si sigue faltando carácter → principio compositivo | Alternativa a Taste. Probar sin logotipo. Revisar licencia particular y compatibilidad antes de importar, no asumir runtime Claude. |
| [web-verify](../../.agents/skills/web-verify/SKILL.md) RICDAPV ADOPT | Responsable, entrega o regresión → controles y límites desde raíz Git | Para ensayo usar adaptador propio. Verificar SHA y salida. Evitar pruebas sobre checkout equivocado. |
| [Playwright](https://playwright.dev/) 1.61.0 y Chromium 149.0.7827.55 RICDAPV ADOPT | QA, escenario sintético → capturas, interacción, métricas | Módulo externo por PLAYWRIGHT_PATH, fuera de package.json. Comprobar navegador real. No instalar ni enviar datos. Emulación no es hardware. |
| [Revisores ECC](../README.md) RICD, diseño y código APV ADOPT | Responsable deriva capturas a diseño, diff a código, acceso a seguridad, tarea a E2E, transición a movimiento y carga a rendimiento → dictamen por riesgo | Seis perfiles, no seis ejecuciones. Alternativa manual declarada. Reproducir hallazgo y comprobar permisos antes de confiar. |
| [Ciclo inspirado en Tan](WORKFLOW.md#ciclo-creativo-acotado) adaptación local RICDAPV ADOPT | Responsable y QA, fallo repetible → prueba y decisión anterior/posterior | Usa EVALS y checkpoint existentes. Comprobar regresión separada. Evitar entrenar para un juez o acumular instrucciones. |

### Emil y movimiento

[Inventario oficial MIT](https://github.com/emilkowalski/skills/tree/8660acef2380863cd8a6f40febd208e4f396d0d2/skills). Se leyeron las entradas indicadas. Comparación de los cuatro SKILL.md locales en ~/.agents/skills normalizando finales de línea y espacios exteriores con [8191efe](https://github.com/emilkowalski/skills/tree/8191efe18fc813cc77854c0b7dc10960d18130fa/skills) dio cuatro coincidencias y ninguna con 8660ace. Identifica contenido compatible, sin certificar instalación desde un commit único. Codex anuncia esas cuatro. El resto tiene documentación legible, sin ejecución ni instalación Emil verificadas. No copiar comandos de plugins Claude. Para todos, usar texto selectivo bajo MIT, validar enlaces y scripts en versión fijada antes de incorporar. Nunca leer historial privado o hacer cambios de configuración como requisito.

| Entrada y radar | Disparador, responsable, entrada → salida | Control y alternativa |
|---|---|---|
| emil-design-eng RICD ADOPT | Implementador, control sin respuesta → estados de pulsación y foco | Probar teclado y puntero, evitar efectos innecesarios |
| animation-performance RICD ADOPT | Rendimiento, traza con saltos → causa y corrección | Medir fotogramas en dispositivo, no deducir FPS de LCP |
| improve-animations RICD ADOPT | Revisor de movimiento, escena existente → diagnóstico y cambio acotado | Antes/después e interrupción, no duplicar review-animations |
| animation-vocabulary RICD ADOPT | Director, descripción imprecisa → término y ejemplo | Validar intención en boceto, no crear efecto solo por nombrarlo |
| apple-design R ASSESS | Director, gesto físico → continuidad, tipografía legible y respuesta sobria según [Apple](https://developer.apple.com/design/human-interface-guidelines/motion) | Interrumpir, invertir, reducir. Conservar identidad propia |
| animate R ASSESS | Implementador, cambio nuevo → entrada y salida CSS | Comparar quietud y claridad, alternativa CSS directa |
| choreograph R ASSESS | Movimiento, varias capas → secuencia y solape | Probar orden y cancelación, simplificar si distrae |
| gestures R ASSESS | Implementador, arrastre → manipulación directa | Probar cancelación, alternativa de teclado y scroll nativo |
| prototype R ASSESS | Director, duda estructural → variantes navegables | El prototype instalado corresponde a Matt Pocock según .skill-lock.json. Evitar colisión. Preferir bocetos |
| review-animations R ASSESS | Revisor, transición terminada → hallazgo por estado | Comparar con perfil de movimiento, sin duplicar |
| find-animation-opportunities R ASSESS | Director, fallo de orientación → oportunidad concreta | Contrastar tarea sin animación |
| remove-animations R ASSESS | Revisor, retraso repetido → retirar efecto | Medir tiempo y preservar respuesta visible |
| mobile-native R ASSESS | Implementador, interfaz móvil → ajuste de viewport o tacto | Probar zoom, teclado y dispositivo, no simular sistema |
| break-ui R ASSESS | QA, componente frágil → textos extremos y vacíos | Fijar regresión sintética en Playwright, sin datos de cliente |
| learn-taste R ASSESS, adaptación manual TRIAL | Responsable, corrección autorizada → propuesta acotada | Activación explícita en origen. [Flujo local](WORKFLOW.md#aprendizaje-autorizado), sin lectura automática de sesiones ni escritura sin aprobación |

### Exploración, exportación e implementación

No se resolvieron gsap, lenis, three ni @splinetool/runtime en la raíz. Versiones de manifiestos externos, no instaladas. Antes de un ensayo local, fijar revisión y licencia, comprobar coste de red, permisos, bytes, mantenimiento y salida, teclado, anclas, foco, movimiento reducido y móvil. Comparar contra CSS, imagen fija o HTML semántico. Conservar ruta funcional si falla el script o GPU. No combinar dependencias por costumbre.

| Recurso y radar | Responsable, carencia → resultado | Acceso, validación y coste |
|---|---|---|
| [Stitch](https://stitch.withgoogle.com/) y [Stitch Skills](https://github.com/google-labs-code/stitch-skills/tree/953d8f86cb1d19517afc93350e376b56778ee73e) Apache-2.0 para skills R ASSESS | Responsable, variantes de baja fidelidad → boceto, HTML estático o DESIGN.md | Codex documentado. Sin MCP Stitch visible ni configuración identificada. Requiere proyecto, clave u OAuth para https://stitch.googleapis.com/mcp. No subir material. extract-static-html prepara HTML autocontenido desde una aplicación para llevarlo a Stitch. extract-design-md figura en el árbol. Sin prueba de ida y vuelta. Revisar salida, licencias y fidelidad frente a boceto local. |
| [Paper](https://paper.design/build-log) RIC ASSESS | Responsable, comparar composición → lienzo o exportación | MCP anunciado y configurado. Guía e información básica devolvieron Desktop cerrado. Sin versión, escritura o exportación comprobadas. Interfaces de JSX, captura y PDF anunciadas. Confirmar cuenta, sincronización, destino de archivo y derechos antes de usar, preferir boceto local. |
| [GSAP](https://gsap.com/docs/v3/) 3.15.1 5e6c35f R ASSESS | Implementador, cronología coordinada difícil en CSS → timeline | Revisar licencia específica y plugins, desmontaje, interrupción y coste de script |
| [Lenis](https://github.com/darkroomengineering/lenis/tree/5d74a656fb5519089dd6346edc8e5595e94f91d1) 1.3.30 MIT R HOLD | Implementador, beneficio demostrable de scroll → desplazamiento mejorado | Validar anclas, teclado, historial, scroll anidado y reducción. Riesgo con snap. Nativo por defecto |
| [Three.js](https://github.com/mrdoob/three.js/tree/61de141e9c36721b1a339eb497f3b9f6a9d68bdb) 0.187.0 MIT R ASSESS | Implementador, manipulación espacial personalizada → escena programática | Validar GPU, memoria, licencias de modelos y recuperación sin canvas |
| [Spline](https://docs.spline.design/exporting-your-scene/web/exporting-as-self-hosted-project) R ASSESS | Responsable visual, autoría 3D justificada → escena exportable | Cuenta y plan sin validar. Autoalojado documentado para Enterprise. Verificar runtime y archivos incluidos, terceros, peso y derechos. No cargar escena remota sin permiso. Alternativa estática |

### Referencias y opciones futuras

Investigación opcional del responsable. Para cada observación registrar URL y fecha, principio observado, relevancia comercial, adaptación, límite de acceso o licencia y prueba. Extraer relaciones, no sistemas de marca. Referencias web sin versión fija, R ASSESS, navegación pública sin iniciar sesión. [Awwwards](https://www.awwwards.com/) para narrativa, [Land-book](https://land-book.com/) para composición y [Godly](https://godly.website/) para interacción no fueron accesibles al lector. [Mobbin](https://mobbin.com/) para secuencias y [Lapa Ninja](https://www.lapa.ninja/) para jerarquía muestran portadas públicas. [Refero Styles](https://styles.refero.design/) organiza DESIGN.md por tipografía, separación y componentes. Adaptación propuesta, comprobar si la distancia visual agrupa acción y contexto en móvil. No descargar un sistema completo ni atribuir mejora. Comparar con un competidor, sector adyacente, fotografía, editorial, arquitectura, empaque, tipografía o cultura gráfica según la pregunta. Reemplazo sin acceso, boceto propio. Sin conectores ni reproducción de materiales.

**Multitenencia · HOLD.** Arquitectura futura si operaciones repetidas justifican compartir infraestructura. Responsable técnico debe demostrar separación de clientes en almacenamiento y caché, autorización en servidor, dominios verificados, configuración por cliente, propiedad y exportación de datos, recuperación y migración individual. Comparar mantenimiento, incidentes y coste con sitios separados. Sin implementación.

**[Base44](https://docs.base44.com/) · R ASSESS.** Opción separada para prototipos administrativos. Backend gestionado implica posible dependencia del proveedor. Antes de una prueba, titular del proyecto debe validar propiedad contractual de código y datos, plan, cuotas y coste recurrente, exportación íntegra, permisos, registros, borrado y reconstrucción fuera de plataforma con datos sintéticos. Sin cuenta, versión ni portabilidad verificadas. No migrar ni activar.

## Estado histórico V0.2

Registro previo a V0.3. [Fuentes y exclusiones](FUENTES.md) · [Decisión experimental](v02/RESULTADOS.md).

| Recurso | Estado y uso |
|---|---|
| Double Diamond | ADOPT como proceso creativo subordinado a la especificación vigente. |
| web_creative_director | TRIAL. Invocación nativa Desktop comprobada. Fallback conservado. |
| Marketing Skills | TRIAL selectivo. Cuatro adaptaciones de texto. Sin ventaja incremental media en los dos pilotos. |
| Impeccable | TRIAL de crítica textual. Sin ventaja incremental media. Sin suite, motor ni inyección. |
| Playwright, Emil y web-verify | Mantener funciones existentes. |
| Taste, frontend-design y Stitch | ASSESS sin instalación. |
| Otras capas de orquestación | HOLD. |

## Registro histórico V0.1

Evaluación documental de fuentes originales y estado, no auditoría completa del código ni instalación. Versiones/revisiones externas no fijadas: verificar SHA, fecha, licencia y compatibilidad al experimentar. No ejecutar comandos de README sin revisión. No hay adopción permanente por popularidad.

| Recurso | Fuente | Estado / Radar | Uso propuesto y solapamiento |
|---|---|---|---|
| Double Diamond | https://www.designcouncil.org.uk/resources/the-double-diamond/ | Metodología ADOPT | Divergir/converger en problema y solución. Sin dependencia. Adaptación propia. |
| Marketing Skills (Corey Haines) | https://github.com/coreyhaines31/marketingskills | No verificado localmente / TRIAL | Consultar product-marketing, customer-research, copywriting y cro. Confirmar nombres vigentes en SKILL.md. Posicionamiento, objeciones, CTA, copy y medición. No cargar suite, outreach, ads, analytics, integraciones ni duplicar brief. |
| Impeccable (pbakaus) | https://github.com/pbakaus/impeccable | No verificado localmente / TRIAL | Vocabulario, contexto de producto/diseño, criterios de crítica e iteración. Compatibilidad Codex declarada en README. Evaluar después del baseline; no duplicar web_design_reviewer ni imponer PRODUCT/DESIGN.md si la especificación actual cubre los datos. |
| Taste Skill (Leonxlnx) | https://github.com/Leonxlnx/taste-skill | No verificado localmente / ASSESS | Explorar composición, referencia y browser check. Su starter/prescripciones pueden reintroducir uniformidad; comparar con Impeccable y Playwright, no combinar por defecto. |
| Anthropic frontend-design | https://github.com/anthropics/skills/tree/main/skills/frontend-design | Referencia / ASSESS | Principios de diseño distintivo, no importar runtime Claude ni instalar con Impeccable sin beneficio incremental. |
| Google Stitch | https://stitch.withgoogle.com/ | Estado no verificado / ASSESS | Exploración de variantes o bocetos si realmente aporta y hay acceso autorizado; no dependencia del MVP ni transferencia de datos sin permiso. |
| Playwright | https://playwright.dev/ | Mantener | El catálogo documenta 1.61.0 con Chromium y Node 22.12.0 en la ronda Mazatlán; verificar versión y navegador actuales. No instalar otro verificador por defecto. |
| Emil Kowalski | https://emilkowal.ski/ | Mantener alcance existente | Movimiento deliberado y accesible; consultar skills ya disponibles; no instalar duplicados. |
| Codex custom agents | https://learn.chatgpt.com/docs/agent-configuration/subagents | Nativo, prueba pendiente | Project-scoped .codex/agents; comprobar runtime y permisos heredados. Fallback manual. |
| Framework multiagente extra | — | HOLD | No resuelve el criterio creativo; añade orquestación redundante. |

Fuentes de inspiración (uso de referencia, no licencia de las imágenes): https://www.awwwards.com/, https://land-book.com/, https://godly.website/, https://mobbin.com/. Una discusión comunitaria describe resultados repetidos aun usando skills: https://www.reddit.com/r/ClaudeAI/comments/1t3ht2g/claude_code_frontenddesign_skill_always_outputs/ (anécdota, no benchmark). No extrapolar de estética premiada a resultados comerciales.

## Safe integration plan
Fase 0: nativo, documentación local, cero instalaciones; baseline y smoke test. Fase 1: leer README, licencia, SKILL.md, referencias transitivas y scripts de cada candidato en revisión exacta; registrar SHA, versión, requerimientos (Node/browser/CLI), datos y destinos, dependencias, hooks, red, credenciales, coste y licencias. Distinguir texto de código ejecutable. Verificar nombres y rutas porque cambian. No ejecutar scripts remotos, npx o instalaciones amplias automáticamente.
Fase 2: proponer al usuario una incorporación mínima, un candidato a la vez, en sandbox de proyecto con datos sintéticos. Ningún cambio global, credencial, permiso nuevo, hook o servicio externo sin autorización. Ejecutar baseline y misma tarea con la técnica seleccionada; si se justifica integrar, copiar/adaptar solo material permitido, documentar atribución/licencia, pin y mantenimiento. No vendorizar obras externas innecesariamente.
Fase 3: registrar resultados y decidir ADOPT/TRIAL/ASSESS/HOLD. Eliminar únicamente archivos propios añadidos o revertir su commit para rollback; no borrar trabajo ajeno. Mantener contrato operativo sin dependencia externa. Si una herramienta no disponible, usar revisión manual y señalar limitación.

No se confirma que Marketing Skills, Impeccable, Taste o Stitch estén instalados, ni se les asigna score sin prueba. El estado de disponibilidad local de Emil u otros recursos debe comprobarse; no cambiar configuraciones existentes.
