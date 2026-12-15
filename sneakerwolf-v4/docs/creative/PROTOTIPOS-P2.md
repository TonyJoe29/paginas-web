# Informe de proyecto · Sneakerwolf V4 · SW4-P2

Revisión de prototipos del 15 de diciembre de 2026. [Alcance](CLIENT_BRIEF.md), [marca y derechos](BRAND.md), [consulta de referencias y límites](REFERENCIAS.md). La decisión visual corresponde al usuario.

## Decisión pendiente

[A · Página doble](http://127.0.0.1:8174/?vista=a) presenta dos siluetas y un detalle. Da más superficie a una prenda, pero la primera ficha exige más desplazamiento para leer el precio. [B · Tiras](http://127.0.0.1:8174/?vista=b) centra el par y permite leer tres precios en una fila de escritorio y dos en móvil. Los paneles estrechos dejan más margen en prendas y pueden recortar las punteras. Recomiendo campaña A y retícula B. El [comparador](../../comparar.html) usa las mismas ocho pantallas en ambas dimensiones. El menú, ficha, perfil y flujo de compra comparten implementación para aislar el efecto de la composición.

## Ejecución y crítica

Double Diamond acotado a la dirección del usuario. La aprobación de la identidad procede del encargo V4. Brand Strategist V1.0 TRIAL nativo, marca4, SW4-B1, propuso el Vulcanized por sus vistas y contraste. Creative Director V0.5 TRIAL nativo, dir4, contrato BRAND 1, propuso las dos retículas y criticó P1 mediante descripción textual. Ambos recibieron evidencia de la conversación. El responsable verificó tamaño y composición localmente. web_design_reviewer rev4 examinó los primeros renders y sugirió concentrar el detalle sobre flechas y cordón. web_code_reviewer codigofinalv3 detectó filtros residuales y pérdida de recogida al recargar. Se verificaron las correcciones en los recorridos.

Caveman para síntesis. Impeccable local para contrastar silueta y legibilidad. emil-design-eng para estados de foco y pulsación, transición limitada a opacidad y transformación y alternativa sin animación. Sin GSAP ni 3D. El resto de habilidades de animación queda para la ejecución elegida. Sin activación de Taste, apple-design, Stitch o Paper. No se enviaron imágenes a servicios externos. Sin instalaciones ni cambios globales.

[Antes](../validacion/antes.jpg) y [después del ajuste de encuadre](../validacion/despues.jpg). Se reforzó el degradado del título, se priorizó la silueta en móvil y se conservaron las mangas de las prendas. En el ajuste final se compactaron menú y ficha móvil, y se reservó el cambio de foto a puntero o foco. [Montaje final](../validacion/fin.jpg). La carga inicial a 1440 pasó de 3 175 510 a 1 930 464 bytes. Sigue por encima de los 646 073 bytes de V3. Las fotos grandes ofrecen más detalle a costa de transferencia. Pendiente optimización responsive del diseño elegido.

## Comprobación y reservas

PowerShell, Git y Node para aislar V4, revisar los 52 enlaces inventariados y contrastar 60 huellas de medios de F3 sin diferencias. Se preservan 35 productos, 27 de prueba y 8 de archivo, 124 variantes. Dos Vulcanized en campaña y 33 paneles. Perfil y datos de compra comparten el origen local de V4 exclusivamente. Sin importación de pedidos personales. El modelo aparece solo en el menú.

web-verify desde catalogo-web con npm run verify -- sneakerwolf-v4. [Resultado](../validacion/final/resultado.json), [navegador](../validacion/final/browser.json), [recorridos y geometría](../validacion/final/recorridos.json). Chromium 149 y Playwright local. 48 capturas de las dos propuestas. Cuatro compras de prueba a 390 y 1440. Cuenta de 11 etiquetas de prueba y 454 comprobaciones de destino, no compradores diferentes. Se probaron Escape y retorno, filtrado, cero resultados, selección, aumento, reducción, recogida persistente, compra, stock, favoritos, seguimiento y reinicio. No cambió el rectángulo de producto medido al revelar la vista previa. Portada A en cuatro anchos y respaldo sin JS. LCP local máximo 360 ms y CLS 0. El control de carga tras desplazamiento revisa dimensiones naturales y errores de imagen, tras fallar la decodificación forzada simultánea. No equivale a validar todos los carruseles. Las 32 imágenes del comparador sí se decodificaron.

V3 queda como control de regresión comercial. El informe de Inés Valdés sirve de referencia para continuidad entre vistas y detalle. No se afirma superioridad ni se ha repetido aún una evaluación comparativa completa. Faltan aprobación de composición, revisión de todos los recortes, regresión exhaustiva de compra y pruebas en dispositivos reales. Prototipo local, pendiente de validación de portafolio y de negocio. Sin permisos de difusión, inventario vigente, política comercial aprobada o pagos reales.
