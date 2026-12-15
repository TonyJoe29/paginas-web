# Kaizen Pilates V2 · Mazatlán

[Abre la web](index.html) en un navegador manteniendo juntos el HTML, CSS, JavaScript y fotos. Demo local en español. Marca B y dirección C aprobadas. El repositorio público incluye las cuatro fotografías de Kaizen con autorización confirmada para GitHub. Sin despliegue web, envío de consultas ni almacenamiento de mensajes.

[Informe](docs/creative/PROJECT_INTELLIGENCE_REPORT.md) · [Checkpoint](docs/checkpoint.md) · [Fotografías](docs/creative/ACTIVOS.md) · [Prototipos](docs/prototipos/comparar.html) · [Pruebas](docs/entrega/resultado.json)

Desde la raíz del catálogo, con Node 22 y PLAYWRIGHT_PATH apuntando al módulo Playwright existente con Chromium, ejecutar npm test, npm run evals, npm run verify -- kaizen-pilates-v2 y node kaizen-pilates-v2/docs/comparar.cjs. La última orden reescribe la medición local. El verificador construye una copia temporal y muestra su ubicación.
