# Checkpoint · Creative & Branding Stack V1.0

13-12-2026 · rama local creative/branding-v1. Base main y HEAD remoto 67d15c3ee505b37f69af7e9ea0922d58e52ef13c. V0.3 existía en creative/v03-local a9ca213. Integración local db0151e144d6af316b74cd858cd458f097fe76c8 sobre main. Ningún sitio forma parte del cambio.

## Diagnóstico

- Codex CLI 0.177.4 observado. Esta sesión anunció seis revisores ECC y web_creative_director. Sonda nativa S1 sin sugerir versión devolvió «Dirección creativa V0.2 · TRIAL», rechazó publicación incrustada y propuso restaurar foco al agotar asiento. V0.3 implementada en archivos y operativa en modo manual. No acreditar recarga nativa de V0.3 ni del nuevo contrato. web_brand_strategist ausente de tipos anunciados. Ambos TRIAL, repetir [sonda](../README.md) en sesión nueva antes de atribuir activación.
- Revisión de ocho perfiles. Cinco revisores solicitan solo lectura, E2E conserva workspace-write. Ambos creativos piden solo lectura y deshabilitan shell, apps, plugins, memoria y petición de permisos. Sesión padre con acceso completo y red. Son restricciones declaradas, no prueba de aislamiento. Revisor de seguridad independiente detectó excepciones antiguas de prototipado y transferencia automática. Se limitó la simulación a papel sintético bloqueado y se exigió aprobación para retener preferencias o promover aprendizajes.
- Cuatro adaptaciones comerciales, Impeccable y web-verify presentes bajo .agents/skills. El responsable lee por ruta cuando no hay descubrimiento. Cuatro entradas Emil presentes en el equipo. Paper anunciado, Stitch ausente. Sin comprobar cuentas ni leer lienzos. No se resolvieron gsap, lenis, three, @splinetool/runtime ni playwright desde la raíz. Se cotejaron manifiestos externos de GSAP, Lenis y Three y licencias de Taste, Anthropic y Emil. Para los dos recursos nuevos se inspeccionaron los árboles Git públicos sin ejecutar código remoto. Ver [registro](../TOOL_RADAR.md).
- Al añadir reglas a criterios.md falló la huella de la ronda previa. Se conservó íntegro el archivo y se integró la selección en web/README.md y el perfil de diseño. No se cambió el calificador.

## Ensayo controlado

[Casos y revisión S2](CASOS.md). Responsable en dos pasadas manuales por caso, con entrada sintética y sin aprobación simulada como real. Selección mínima de texto y boceto. El taller diferencia intervención y conformidad, el cine distingue participación presencial y programación. Se descartaron relatos sin soporte, se ignoró la instrucción incrustada y no se activaron servicios. La separación es de proceso, sin aislamiento entre pasadas. El verificador informa caracteres por ficha y perfil, no tokens ni coste total del hilo.

web_design_reviewer independiente confirmó trazabilidad y diferenciación, señaló la pérdida de contexto sin dibujo y el sesgo de orden de A/B. Tras S2 confirmó resolución textual de ambas objeciones. Quedan pendientes usuarios, percepción real, teclado y móvil de estos bocetos. Sin implementación, conversión, validación de mercado ni comparación causal. Mantener TRIAL. Próxima evaluación con y sin estratega sobre las mismas entradas, igual presupuesto, juez ciego y sector reservado. Comparar fidelidad, diferenciación, utilidad del traspaso y coste. Empate, regresión o evidencia insuficiente conservan la referencia.

## Reproducción desde la raíz Git

Python 3.12.11 local para el control documental opcional. Node 22.12.0. PLAYWRIGHT_PATH apunta al directorio externo de Playwright 1.61.0 con Chromium 149.0.7827.55. No instalar nada.

```powershell
python web/creative-director/v1/verificar.py
npm test
npm run evals
node web/creative-director/v03/regresion.mjs
git diff --check 67d15c3
git diff --name-only 67d15c3
```

Resultado del corte. Verificación documental correcta, 16/16 controles autónomos y cotejo histórico 11/12 frente a 12/12, sin repetir esa ronda. Regresión V0.3 correcta en 31, 64, 82, 27, 49 y 76 con teclado a 320 px, reducción y JS desactivado. Estas seis pruebas corresponden a muestras previas de interacción. No validan visualmente los ejercicios de marca. Sin ejecutar adaptadores de sitios.

## Reversión

Ensayo con índice Git temporal, sin cambiar el checkout. Aplicar en sentido inverso el diff binario de V1.0 y después el de integración de V0.3 reprodujo exactamente los árboles de db0151e (c7ed16be) y 67d15c3 (c9642855). Sin simular conflictos de cambios posteriores.

La rama y el worktree principal siguen en main con ORIGEN aparte. Para abandonar el ensayo basta con usar main. Para conservar V0.3 y retirar V1.0, en rama limpia revertir solo el commit de consolidación posterior a db0151e mediante git revert con su SHA. Para volver además a la base, tras comprobar padres, revertir el merge con `git revert -m 1 db0151e`. Si se integra en otro historial, identificar el commit o merge efectivo y revisar dependencias antes de revertir. Repetir controles aplicables. Sin reset, limpieza de clientes, cambios globales ni borrado de evidencia.
