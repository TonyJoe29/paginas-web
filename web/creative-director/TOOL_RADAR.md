# Radar de herramientas y referencias — 2026-12-13

## Estado V0.2

Prevalece sobre la fotografía inicial que sigue. [Fuentes y exclusiones](FUENTES.md) · [Decisión experimental](v02/RESULTADOS.md).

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
