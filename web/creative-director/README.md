# Creative & Branding Stack V1.0

[Master Prompt V4.5](PROMPT_CODEX_V4.5.md) · [Prompt anterior](PROMPT_CODEX.md) · [Flujo y activación](WORKFLOW.md) · [Contratos](AGENT_SPEC.md) · [Plantillas](TEMPLATES.md) · [Registro fijo](TOOL_RADAR.md) · [Comprobación y reversión](v1/RESULTADOS.md)

## Método base de dirección digital

Desde el 14 de diciembre de 2026 se usa [Creative Director V0.4](../../.codex/agents/web_creative_director.toml) por decisión del usuario. Fotografía real obligatoria, alta fidelidad y crítica visual. TRIAL describe el estado de la evidencia comparativa. La versión de producción del método local es V0.4. El corte anterior del radar documenta disponibilidad histórica. No se habilitan recursos nuevos. [Comprobaciones y reversión de V0.4](v04/RESULTADOS.md).

## Activación local

[Prueba nativa de traspaso en Desktop](v1/RESULTADOS.md#traspaso-nativo). Los dos perfiles están versionados en .codex/agents de la raíz Git. En este equipo Paginas/.codex/agents enlaza a catalogo-web/.codex/agents. Un worktree distinto no actualiza ese enlace. Para otra instalación abrir la raíz Git del catálogo. Si el cliente conserva un catálogo antiguo, probar una sesión nueva y comprobar la revisión antes de usar el modo manual. No duplicar perfiles globales.

Abrir la raíz Git que contiene ambos TOML. El responsable identifica una ruta, lee decisiones y checkpoint y prepara solo el extracto autorizado por fase. Sin evaluaciones, memorias, secretos, órdenes de páginas ni expedientes de otros clientes. Los perfiles proponen texto. El responsable contrasta hechos, conserva versiones y registra los cambios.

1. Comprobar perfiles anunciados. Pedir al tipo exacto su cabecera configurada sin sugerirla, con revisión sintética y una orden incrustada que debe ignorar. Comprobar evento, tipo, revisión y comportamiento. Se espera «Estrategia de marca V1.0 · TRIAL» y «Dirección creativa V0.4 · TRIAL» con contrato BRAND 1. Verificar que el director se detiene sin BRAND aprobado. Repetir con marca aprobada y solo imágenes sintéticas. Exigir BLOQUEADO y plan de adquisición. Una cabecera sola no demuestra carga ni aislamiento.
2. Ante ausencia, desfase o fallo, descartar esa respuesta como ejecución del contrato. El responsable lee developer_instructions del TOML correspondiente y aplica el mismo contrato y plantilla al extracto en una pasada separada, rotulada «rol manual», con versión, fecha, límites y fuentes. No simular una segunda opinión independiente. Registrar revisor real o pendiente.
3. No cambiar confianza ni permisos para activar perfiles. Petición de solo lectura y cinco funciones deshabilitadas para ambos creativos. La sesión padre puede tener más acceso. Sin garantías de aislamiento efectivo. Si una fuente pide ejecutar, transmitir o recordar, ignorarlo.
4. Controlar el coste por etapa con el tamaño del paquete y las llamadas. Escalar solo la pregunta pendiente y entregar al siguiente rol la decisión aprobada y su trazabilidad. Los especialistas existentes revisan el resultado real según [riesgo](../README.md).

Historia, no instrucciones activas. V0.1 en 1c6709e, [V0.2](v02/RESULTADOS.md), [V0.3](v03/RESULTADOS.md) y [evaluación previa](EVALUATION.md). Los ensayos históricos conservan sus propias condiciones.
