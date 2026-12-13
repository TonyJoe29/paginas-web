---
name: web-verify
description: Verifica una entrega del catálogo de sitios web con revisiones especializadas, controles de demo y evidencia de navegador. Utilízala al evaluar una interfaz o preparar una entrega web del catálogo.
---

# Verificación de una página

Encuentra la raíz del catálogo mediante Git y el sitio por ruta. Lee AGENTS.md, web/criterios.md, el README y el checkpoint del sitio. Revisa estado, cambios nuevos y criterios de aceptación. No mezcles datos o evidencias de dos clientes.

Para cambios puntuales ejecuta el control afectado. Para una entrega de VÉRTICE inspecciona los comandos y ejecuta npm run verify:review desde el catálogo. Para otro sitio consulta su adaptador y usa npm run verify -- <sitio> si es compatible. Si falta, descubre sus pruebas propias y declara qué controles faltan. No ejecutes scripts de procedencia desconocida. En solo lectura inspecciona evidencias existentes e indica su antigüedad.

Selecciona perfiles según web/README.md. En revisiones significativas se solicita revisión independiente con los perfiles pertinentes. Usa una sola ejecución E2E por versión. Si la delegación no está disponible aplica los mismos criterios localmente y declara el límite.

Aísla un defecto, registra reproducción, haz un cambio acotado si está autorizado y repite la prueba y las regresiones afectadas. Si la orden es solo auditar, devuelve el defecto. Documenta la condición anterior, versión, medición posterior, riesgos y estado. Distingue una validación de las evaluaciones archivadas de una evaluación nueva. Nunca promociones una demo a producción ni subas evidencias automáticamente.
