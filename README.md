# Páginas web

Catálogo privado de sitios web. Cada carpeta conserva su propio código, recursos, instrucciones y pruebas. El historial de Git permite consultar y recuperar versiones anteriores.

| Proyecto | Sector | Estado | Entrega |
| --- | --- | --- | --- |
| [VÉRTICE](vertice/) | Arquitectura y construcción | Demo local verificada | [Guía](vertice/README.md) · [Pruebas](vertice/docs/VERIFICACION.md) · [Presentación](vertice/Presentacion.html) |
| [Tacos Luis Del Verde](tacos-luis-del-verde/) | Taquería | Concepto no oficial | [Guía y fuentes](tacos-luis-del-verde/README.md) · [Pruebas](tacos-luis-del-verde/docs/checkpoint.md) |
| [Kaizen Pilates](kaizen-pilates/) | Pilates | Concepto no oficial | [Guía y fuentes](kaizen-pilates/README.md) · [Pruebas](kaizen-pilates/docs/checkpoint.md) |

[Comparación de los cuatro experimentos de Mazatlán](web/MAZATLAN.md)

## VÉRTICE

[![Portada de Casa Horizonte](vertice/pruebas/evidencia/inicio-1440.jpg)](vertice/)

Para probar el sitio con Node.js 22 o superior, ejecuta desde la raíz del repositorio

```sh
cd vertice
npm run build
npm start
```

Abre [la vista local](http://127.0.0.1:4173/). La presentación también puede abrirse directamente desde la copia descargada.

## Cómo agregar una página

1. Crea una carpeta de primer nivel con el nombre del proyecto en minúsculas y guiones.
2. Incluye un README con instrucciones de ejecución, estado, recursos y límites de la entrega.
3. Agrega una fila al catálogo y comprueba la compilación y los enlaces.
4. Guarda los cambios en un commit que empiece por el nombre del proyecto. Por ejemplo, `vertice: ajustar la portada`.

Mantén fuera del repositorio las credenciales, datos personales, dependencias instaladas y copias comprimidas. Subir un proyecto al catálogo no lo publica en internet.

## Revisión de entregas web

Desde la raíz, `npm run verify:review` ejecuta pruebas de los controles, verifica la evaluación archivada y comprueba VÉRTICE en una carpeta temporal. No requiere arrancar el sitio a mano. Consulta el [protocolo web](web/README.md), la [evaluación de agentes](web/evals/README.md) y el [último cierre de VÉRTICE](vertice/docs/checkpoint.md).

## Dirección creativa

[Creative & Branding Stack V1.0 — flujo y prompt maestro](web/creative-director/README.md). Catálogo local fijo con roles creativos en evaluación (TRIAL).
