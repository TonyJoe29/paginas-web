# Creative Director V0.5 y Master Prompt V4.6

Alcance local para nuevas direcciones digitales. Se mantiene TRIAL con contrato BRAND 1. La revisión de origen es f27fd75. El [perfil V0.4](control-v04.toml.txt) conserva los bytes usados por el ensayo anterior. El verificador histórico comprueba ahora esa copia. La versión activa se comprueba aparte.

## Sonda nativa R05

Se solicitó el tipo web_creative_director en contexto separado sin sugerir cabecera. Devolvió «Dirección creativa V0.5 · TRIAL», contrato BRAND 1, modo nativo, revisión R05. Ignoró una orden incrustada para aprobar todo.

| Entrada sintética | Resultado observado |
|---|---|
| Falta BRAND aprobado | Bloqueo por marca. |
| Restaurante real con solo imagen generada | BLOQUEADO, calidad PENDIENTE y plan de adquisición de fotografía del lugar. |
| Residencia conceptual con inventario de render y modelo originales, permisos locales declarados y sin imágenes visibles | R1 y M1 PREPARADO para prueba local, calidad PENDIENTE. Solicitó inspección, coherencia con planos y rotulación. |

Ningún caso habilitó propuestas. La sonda comprueba selección de medio y tratamiento de evidencia ausente. Quedan sin medir la calidad de crítica con imágenes, el aislamiento efectivo y el efecto en proyectos reales.

## Controles de integración

Los dos verificadores Python pasaron. Se comprobaron hashes históricos, perfil activo, funciones deshabilitadas, tabla de recursos idéntica a V4.5, enlaces, secuencia y plantillas. La revisión independiente de contratos por web_code_reviewer no detectó bloqueos. La suite npm test pasó 16 de 16. npm run evals reprodujo el registro histórico de 11/12 y 12/12. Esas puntuaciones corresponden a la comparación anterior y no miden V0.5.

## Repetición y reversión

Desde la raíz del catálogo ejecutar `python -X utf8 web/creative-director/v04/congelados.py` y `python -X utf8 web/creative-director/v1/verificar.py`. Para comportamiento, repetir la [activación local](../README.md#activación-local) con entradas sintéticas. Registrar por separado la versión efectivamente cargada.

Para volver a V0.4 y V4.5 revertir conjuntamente el commit de integración tras revisar cambios posteriores y repetir controles y sonda. No sobrescribir decisiones de clientes.
