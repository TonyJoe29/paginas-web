# Verificación y evaluación del entorno · 12 de diciembre de 2026

## Ejecución reproducible

npm run build y npm test terminaron con código 0. Chromium 149.0.7827.55 sin interfaz, DPR 1, servidor local, sin limitar red o CPU. Las dimensiones representan ventanas emuladas. No hubo dispositivos físicos.

- [Registro principal](../pruebas/evidencia/browser.json). Diez rutas por cuatro configuraciones, 40 vistas sin errores registrados, 23 destinos y 45 capturas. Escritorio 1440 × 900, tableta 768 × 1024 y móvil 390 × 844 con movimiento reducido, repetido sin JS en móvil. Se verificaron estado HTTP, títulos, descripción, idioma, encabezado, anchura, identificadores, etiquetas, alt, decodificación de imágenes y destinos. Se inspeccionaron capturas de portada, portafolio, estudio, ficha, consulta y transición.
- [Recorridos](../pruebas/evidencia/recorridos.json). 29 aserciones adicionales a 360 × 800 con WebGL desactivado. Menú, Tab y Escape, seis miniaturas táctiles, cinco pasos, trazo y luz con flechas, confirmación y reinicio. En la suite principal se probó validación vacía, envío simulado sin peticiones, filtro residencial y retorno, extremos del deslizador, avance y retroceso por teclado y movimiento reducido.
- [Muestra visual](../pruebas/evidencia/visual.json). Presentación local en dos tamaños con imágenes decodificadas y sin desbordamiento. Con movimiento reducido y texto oculto se midió el percentil 10 del contraste de blanco sobre los primeros 170 px del fondo del rótulo de Horizonte. Tras corregir sombras dio 6.06 a 1 en escritorio y 8.44 a 1 en móvil. Es una muestra local, sin certificación WCAG.
- [Portada](../pruebas/evidencia/inicio-1440.jpg) · [Tableta](../pruebas/evidencia/inicio-768.jpg) · [Móvil](../pruebas/evidencia/inicio-390.jpg) · [Transición](../pruebas/evidencia/transicion-1440.jpg) · [Trazo](../pruebas/evidencia/trazo.png) · [Sin JS](../pruebas/evidencia/inicio-390-sin-js.jpg)

## Rendimiento

| Ventana | LCP portada | CLS máximo de carga en 10 rutas | Transferencia portada | Mayor transferencia de una ruta |
|---|---:|---:|---:|---:|
| 1440 | 2276 ms | 0 | 673614 B | 1043893 B |
| 768 | 160 ms | 0 | 448794 B | 448794 B |
| 390 | 108 ms | 0 | 448794 B | 448794 B |

Medición mediante PerformanceObserver hasta el muestreo de carga, antes de interactuar. La suite activa interceptación de red y comprueba LCP ≤ 2500 ms y CLS ≤ 0.1. El valor de escritorio varió. En [cinco aperturas adicionales](../pruebas/evidencia/carga.json) con node pruebas/carga.cjs, sin interceptación y con contextos nuevos en un mismo navegador, el H1 fue el candidato LCP informado. La primera carga dio 2192 ms y la mediana 184 ms. No se establece causalidad ni se extrapola a redes reales. Los eventos registrados para las acciones de teclado de portada llegaron a 112 ms. No equivalen a INP de campo. No hubo tráfico de producción, Lighthouse ni medición de campo.

El WebP mayor pesa 399396 B y el principal 264878 B. CSS y JS suman 13999 B sin comprimir. Distribución completa de 3810838 B. El navegador puede anticipar imágenes diferidas. El índice con muchas imágenes alcanzó 1.04 MB en escritorio y conviene medirlo de nuevo en red limitada antes de publicar.

## Seguridad, accesibilidad y límites

El servidor solo atiende rutas de distribución permitidas. Se verificaron 404 para una ruta inexistente, fuentes, originales y manifiesto, protección de encuadre, nosniff y política CSP que impide envío de formularios y conexiones. La prueba visual inicial confirmó además que se bloqueó la inserción de una hoja inline. Se corrigió el método de medición sin cambiar la política. Ninguna dependencia de producción. Contenido editorial de confianza. Sin auditoría ofensiva ni auditoría integral de accesibilidad. Quedan navegador móvil real, lector de pantalla, zoom alto, pruebas de red y configuración final del alojamiento. No hay envío con JS desactivado. SEO limitado deliberadamente por noindex y dominio ficticio.

## Evaluación práctica del entorno

- El directorio inicial estaba vacío, sin Git. El archivo ~/.codex/AGENTS.md tenía 0 bytes al inicio y al cierre. No se localizó plantilla global de proyecto aplicable en las rutas revisadas ni flujo global ejecutable. Las plantillas localizadas en Agent Skills System eran de editores. No se importaron decisiones ni archivos de KODA. Se empleó una sola especificación en docs/ESPECIFICACION.md.
- Memory Brain devolvió ocho entradas en el contexto consultado, incluida información ajena al proyecto, sin adoptar esos antecedentes como requisitos. Agent Skills System aportó el criterio de Karpathy de reducir el recorrido a una unidad verificable. Se aplicó el ciclo de comportamiento de TDD de Matt Pocock a la confirmación y la comprobación previa al cierre de Superpowers encontrada en caché. La habilidad QA interactiva estaba orientada a reportes de GitHub. El flujo de revisión por diff no correspondía a una carpeta nueva.
- Context7 local resolvió /lovell/sharp y consultó la [documentación del proyecto](https://github.com/lovell/sharp/blob/main/docs/src/content/docs/api-output.md) para la salida WebP. ImageGen produjo siete originales. Se reutilizaron Sharp y Playwright disponibles. No hubo instalaciones, cambios globales, intervención del cliente ni publicación.
- No se encontraron habilidades operativas de Emil Kowalski, Everything Claude Code o Freehand en el catálogo inspeccionado, ni ejecutable OpenSpec en PATH. Se adoptaron tiempos cortos, movimiento reducido, pruebas de comportamiento y controles locales sin atribuir ejecución a esas herramientas. Paper estaba disponible. Se eligió prototipar en HTML para revisar directamente recorte, tipografía, estados y teclado en el navegador, sin editar un lienzo externo. Blender y WebGL no añadían precisión sin una maqueta autorizada.
- Un agente preparó la suite de navegador y otro revisó visualmente de forma independiente. La [primera ronda](../pruebas/primera-ronda.json) marcó incorrectamente dos enlaces a imágenes porque esperaba HTML. Ahora comprueba MIME y bytes. La revisión detectó contraste móvil bajo, flecha desplazada, orden de foco y etiquetas de iluminación invertidas. Se corrigieron y se volvió a inspeccionar. La nueva prueba de consulta falló al omitir servicio, luego pasó con resumen completo.
- La [segunda ronda](../pruebas/segunda-ronda.json) registró CLS 0.11084 en el índice móvil. Reservar espacio para filtros y formulario antes de activar JS lo redujo a cero en la ejecución final. Se agregó un fallo automático por presupuesto excedido.
- No hay evidencia suficiente de fallos recurrentes de agentes. Como mejora del entorno, añadir una comprobación de arranque que informe archivo global vacío, ruta de plantilla, versiones y módulos disponibles. La diferencia entre catálogo activo, PATH y cachés obligó a búsquedas adicionales. Como mejora propia del proyecto, automatizar comparaciones visuales por motor cuando se definan los navegadores de producción.
