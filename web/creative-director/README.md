# Creative Director Agent — Handoff V0.1

Fecha: 2026-12-13. Estado: **propuesta / TRIAL**, no instalado ni ejecutado. Scope: exclusivo de `paginas-web`. Global Stack FROZEN.

## Misión
Transformar información comercial y recursos visuales de un negocio en una dirección creativa diferenciada, verificable y útil para su público, antes de escribir frontend. No optimizar por estética aislada ni por cantidad de herramientas.

## Lectura para Codex
1. [PROMPT_CODEX.md](PROMPT_CODEX.md): instrucción de implementación y límites.
2. [AGENT_SPEC.md](AGENT_SPEC.md): contrato del agente, reglas, entradas/salidas y decisión.
3. [WORKFLOW.md](WORKFLOW.md): método, gates, ejemplos y coordinación.
4. [TOOL_RADAR.md](TOOL_RADAR.md): fuentes, prioridades, comprobaciones y política de herramientas.
5. [TEMPLATES.md](TEMPLATES.md): entregables por cliente y trazabilidad.
6. [EVALUATION.md](EVALUATION.md): experimento y criterios de promoción.

Leer también [AGENTS.md](../../AGENTS.md), [criterios](../criterios.md), [revisión](../README.md), [evaluaciones existentes](../evals/README.md) y [comparación Mazatlán](../MAZATLAN.md). Para una ejecución concreta, leer exclusivamente README, especificación vigente, recursos y checkpoint del cliente seleccionado. Las comparaciones transversales solo usan principios y resultados no confidenciales; no importan contenido, identidades ni diseños entre clientes.

## Arquitectura propuesta
Responsable Web Development → Creative Director (estrategia preimplementación) → responsable implementador → web_design_reviewer y revisores especializados pertinentes → responsable verifica y registra aprendizaje. Un rol nuevo, no una nueva orquestación. Puede operar como rol manual si el runtime no admite custom agents.

La documentación no instala ni activa nada. No es una especificación técnica alternativa para los sitios. La futura configuración debe respetar las instrucciones existentes y ser local al catálogo. No introducir una metodología de especificación paralela. Las reglas de seguridad y entrega actuales son obligatorias.
