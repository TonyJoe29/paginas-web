# Project Intelligence Report · informe final del piloto

14 diciembre 2026 · arquitectura · base 13ff22a. Inicio del registro histórico R02. Sin ensayos de usuarios, aprobación, implementación, comparación entre pilotos ni informe final todavía.

## Evidencia y decisiones

- Caveman aplicado a comunicación. V4.5, contratos, instrucciones y Radar consultados. Encargo [R02](CLIENT_BRIEF.md). PDF de referencia revisado en R01, sin nueva transmisión. Fuentes y límites en [referencias](investigacion/REFERENCIAS.md) e [inventario](investigacion/INVENTARIO.md).
- web_brand_strategist nativo, tarea identidad_r02, cabecera «Estrategia de marca V1.0 · TRIAL», modo nativo R02. Recibió F1–F4 y descripciones V1–V3, sin píxeles. Recomendó A con rigor de B. Realización del responsable en [marca](BRAND.md). Ambas opciones y el nombre siguen pendientes. Ningún descarte humano.
- Context7 Three.js para mapas PBR. Three.js 0.187.0 ya local. WebGL con SwiftShader, proyección vertical corregida y sombras 2048. El archivo de luz HDR se reservó, se usaron sol direccional y luz hemisférica para controlar sombra. Playwright externo 1.61.0 con Chromium local para capturas. Sin inferir rendimiento de GPU del visitante.
- Primera prueba de axonometría sin suelo dejaba columnas sin base. Se añadió plinto y repitió captura. El plano de corte inicial coincidía con un muro y ocultaba el vacío. Se desplazó al interior de la crujía y se repitió el dibujo en la misma fuente. Ambos defectos revisados visualmente.
- web_design_reviewer nativo, tarea critica_marca, sin versión declarada en respuesta. Inspeccionó láminas reducidas. Prefirió luz y voz de A con corte de B. Detectó créditos demasiado próximos en A a 960 × 660. Responsable separó crédito y transformación en tres líneas y comprobó de nuevo a 960 × 660. Sin evaluación de interfaz.
- Aprendizaje provisional. Elegir la posición del corte antes de juzgar legibilidad y repetir inspección de atribuciones al reducir. Sin reglas globales ni Learn Taste persistido.

## No aplicados en esta etapa

- Dirección V0.4 pendiente de aprobación. Awesome DESIGN.md, Refero, Awwwards, Godly, Land-book, Lapa Ninja, Mobbin, Impeccable, Taste Skills y Anthropic Frontend Design quedan para investigación y contraste de experiencias. Marketing Skills sin problema concreto de oferta ni conversión.
- Paper y Blender excluidos por encargo. Stitch sin conector anunciado. Spline sin necesidad frente a geometría local. GSAP sin secuencia que lo justifique. Lenis HOLD. Ninguna instalación.
- Emil Design Engineering, Animation Vocabulary, Improve Animations, Animation Performance y Apple Design requieren una interacción que evaluar. Vercel, web-verify y revisiones independientes de código, rendimiento y movimiento pendientes de interfaz. No presentar las capturas de identidad como pruebas de un sitio.

## Reproducción local

Desde la carpeta del proyecto, con PLAYWRIGHT_PATH apuntando al módulo externo ya instalado y el módulo Three.js en estudio, ejecutar node marca/corte.mjs y node marca/producir.cjs. El parámetro tableros de la segunda orden recompone solo las láminas. El navegador resuelve solicitudes sobre archivos locales. Los hashes corresponden a esta revisión, pueden cambiar al variar navegador, renderizador o fuentes. Revalidar inventario tras regenerar. Los estudios previos en estudio/ se conservan sin publicar.

## Dirección D1.1 · 14 diciembre 2026

El usuario aprobó B, nombre y contexto. La recomendación anterior A queda descartada. EX01 cambia únicamente el uso principal en este piloto. [Decisiones y alternativas](DESIGN.md). El evento nativo direccion_d1 devolvió «Dirección creativa V0.4 · TRIAL · contrato BRAND 1 · modo nativo · D1 · primera pasada». Detectó conflicto de apertura y aconsejó sustitución manual bajo EX01. Dos pasadas manuales adaptadas. Revisión independiente revision_d1, web_design_reviewer, versión sin declarar, con repetición tras correcciones.

- [Fuentes y accesos](investigacion/REFERENCIAS.md). Impeccable considerado para crítica de jerarquía, se eligió la revisión visual independiente de la matriz. Paper excluido, Stitch sin conector. Sin cambios de entorno. HTML y CSS locales de muestra, sin sitio de producción.
- Three.js 0.187.0 preexistente para extraer plantas, alzado, galería y capas. El total de las cuatro capas de apertura 03 es 333 196 bytes, sin otras vistas, documentos o navegador. Sin estimar tiempo de carga. Radio nativo y transform bastan para unir y separar. GSAP sin cronología adicional demostrada, Spline sin necesidad de autoría externa, Lenis HOLD.
- Emil Design Engineering para foco, pulsación y respuesta de controles. Animation Vocabulary solo para denominar la traslación de capas. Animation Performance para restringir movimiento a transform y evitar bucles. Improve Animations en revisión de propósito e interrupción. Mantener la transición de 480 ms solo al comparar estados y la versión instantánea con reducción. Comprobar costes en dispositivo físico antes de extender. No se midieron FPS.
- Playwright externo 1.61.0 con Chromium 149.0.7827.55. Doce recorridos, tres variantes a 320, 390, 768 y 1440 px sin JavaScript de aplicación. Inspección de desbordamiento al 100 y 200 % y de textos grandes en 02. Se detectó solapamiento vertical a 390 al duplicar texto, que el control horizontal no detectaba. Se corrigió y repitió. La prueba inicial de URL buscaba una barra extra antes del fragmento, corregida la expectativa. [Pruebas](direccion/pruebas/pruebas.json). [Estados](direccion/pruebas/estados.json) comprueba carga local, ampliación, recuperación al volver a inicio sin imágenes e interrupción del control con movimiento reducido y normal. Sin aprobación automática.
- Repetir desde direccion con PLAYWRIGHT_PATH externo. node planos.mjs, node generar.cjs y node foto.cjs regeneran materiales. node componer.cjs recompone las muestras. node probar.cjs, node estados.cjs y node texto.cjs verifican recorridos, interacción y medidas. Capturas anteriores en pruebas/inicial. Las pruebas de entrega web-verify, código, movimiento, rendimiento y criterios locales de Vercel siguen pendientes de implementación. Sin publicación.

## Cierre de implementación F3 · 14 diciembre 2026

Alcance aprobado por el usuario, B · Registro de proyecto y dirección 03 · Maqueta. Ver [EX01](BRAND.md), [decisión de implementación](DESIGN.md), [entrega](ENTREGA.md), [activos](investigacion/INVENTARIO.md) y [huellas](investigacion/entrega.csv). Esta sección sustituye estados pendientes de etapas anteriores. La aprobación recibida cubre el desarrollo local, no publicación, verificación académica ni aceptación comercial externa.

### Resultado y criterio profesional

Cuatro modelos originales procedimentales. [Geometría](fuente/geometria.mjs), [datos y cámaras](fuente/datos.mjs), [proyecciones](fuente/planos.mjs), [estudios](fuente/estudios.mjs) y [visor](fuente/visor.js). Se seleccionó 03 porque permite pasar del volumen aislado a su planta. 01 trataba el documento como punto de entrada y 02 daba prioridad a la perspectiva. Se conservaron accesos directos a planos y cámaras de recorrido como complementos. No hay evidencia de preferencia de terceros ni mejora comercial.

- Umbral. Cuatro plantas y estudio de crujía, con cama, escritorio, acceso y filtro. La barandilla se abre donde conecta el puente. Estudio de circulación conceptual. Sin solución completa de servicios ni cálculo de evacuación.
- Casa Patio. Se separa la cubierta para comprobar el vacío central. El detalle distingue material de referencia de especificación de obra.
- Intersección. Dos plantas y esquema de circulación entre zonas de lectura. La pasarela cruza detrás del graderío. Sin evaluación acústica, estructural o de instalaciones.
- Horizonte. Ejes, ritmo de sombras y esquema del pórtico. Paisaje sugerido por orientación y borde, sin simular geografía ni ingeniería real.

Los cuatro proyectos incluyen perspectivas locales con dos puntos de vista, planos, cortes y alzados. Vistas fijas ampliables y manipulables con desplazamiento, y acceso a la escena 3D desde cada cámara. En perspectiva se cambia la dirección de la mirada y el zoom. En maqueta se gira y desplaza libremente dentro de los límites de cámara. La rotación de una imagen plana no se usa para simular 3D. No se incorporaron P2 de corte libre, iluminación variable o intercambio de materiales. El corte fijo mantiene una referencia común con la planta y simplifica navegación, reproducción y mantenimiento.

### Aplicación y evaluación de recursos

- Context7 para consultar la documentación de Three.js, esbuild y Playwright. Node 22.12.0 y esbuild 0.28.1 existente para empaquetar el visor clásico que funciona desde disco. Three.js 0.187.0 y OrbitControls locales para órbita, desplazamiento, zoom y despiece. No se instalaron dependencias en esta fase.
- WebGL 2 con instancias, una cámara activa y render bajo demanda. Resolución limitada a 1,65 de densidad y objetivo de 2,3 millones de píxeles, mapa de sombras 1024 o 2048. Nueve mapas de material 256 × 256. Pico observado de 86 400 triángulos reportados en Umbral en las vistas de entrada, incluyendo pasadas de render. No representa el número de polígonos únicos. La memoria real de GPU no se midió. El búfer persistente queda reservado para la exportación.
- Emil Design Engineering para foco y respuestas de controles. Animation Vocabulary como referencia terminológica. Improve Animations en revisión de propósito y cancelación. Animation Performance orientó la actualización bajo demanda. El cambio de separación tarda 450 ms y se interrumpe a partir de la separación actual. En reducción, el cambio es inmediato. Las propiedades geométricas de WebGL requieren redibujar, no son una animación CSS.
- Playwright 1.61.0, Chromium 149.0.7827.55 y web-verify para navegador real local. Criterios Vercel del catálogo en revisión de interacción, foco, alternativa a gestos, legibilidad y retorno. No se instaló la skill externa. Las opciones de investigación y herramientas descartadas siguen en el registro R02 y D1.1. No hubo activación adicional de marca ni dirección. Se mantiene el límite documentado de V0.4.
- Revisiones independientes nativas web_code_reviewer, web_motion_reviewer, web_design_reviewer y web_performance_reviewer, sin versión declarada por sus respuestas. Las dos primeras inspeccionaron código y las otras dos capturas o métricas de F2. El responsable ejecutó el adaptador E2E y verificó las correcciones. No se atribuyen revisiones independientes adicionales al cierre F3.

### Ciclo de corrección y evidencia

| Señal | Causa probable y acción | Repetición |
|---|---|---|
| [F1 bloqueado](evidencia/antes.json), enlace a créditos y CLS 0,407 en inicio de escritorio | La prueba buscaba el fragmento en la página de partida. Validar el ID en la página de destino. La columna de controles aparecía después de la escena. Reservar su espacio. | [Antes](evidencia/navegador-inicial.json) y [después](evidencia/final/browser.json). Enlaces correctos y CLS máximo 0,00651. |
| Código encontró paños altos adscritos a una planta y cámara que remitía siempre a PB | Dividir en cota 4,20 m y asociar vistas elevadas al nivel correspondiente. Ocultar canvas ante pérdida de contexto. | [Intersección](evidencia/final/2-1440.jpg), ocho vistas y simulación de pérdida de contexto. |
| Movimiento reducido reiniciaba cámara y faltaba alternativa al desplazamiento | Conservar órbita y zoom, añadir Mover con botones y flechas. | [Recorridos](evidencia/final/recorridos.json). Pellizco simulado, zoom 2,49 y ángulo 0,808 rad conservados. |
| Diseño encontró instrucción y botón inactivos sin scripts | Texto inicial independiente, controles solo con visor listo. Abrir encuadre y repetir móvil. | [Antes](evidencia/antes-estatico.jpg) y [después](evidencia/final/0-390-estatico.jpg). |
| Rendimiento cuestionó el coste del búfer persistente | Limitarlo a captura. Una exportación intermedia produjo imágenes vacías porque faltaba el indicador de captura. Corregir script, endurecer control de tamaño y repetir las 12 vistas. | [Perspectivas de Umbral](evidencia/final/0-vistas-1440.jpg), [Casa Patio](evidencia/final/1-vistas-1440.jpg), [Intersección](evidencia/final/2-vistas-1440.jpg) y [Horizonte](evidencia/final/3-vistas-1440.jpg). No atribuir una mejora de velocidad a una única causa. |
| El detalle de crujía incluía parte de la cama contigua y el trazo de lectura tocaba las mesas | Ajustar límite de representación y desplazar el trazo al pasillo. | [Módulo](evidencia/final/0-detalle.jpg) y [recorrido](evidencia/final/2-detalle.jpg). |

### Verificación final

[Resultado reproducible](evidencia/resultado.json). Base Git 13ff22a con cambios locales identificados por huella 60ac109e1a35d7021ecc51ccc17254270a681447bf8e39779b4b6b8ee598a787. Las 41 huellas SHA-256 del paquete local coinciden con la copia del adaptador. Cinco rutas, 25 combinaciones, 615 comprobaciones de enlace incluidas repeticiones y 11 recorridos. Máximo LCP 2280 ms frente a 4500 ms, máximo CLS 0,00651 frente a 0,1. JS y CSS 647 495 de 690 000 bytes e imagen mayor 278 848 de 350 000 bytes. Presupuestos locales de esta demo. Sin red pública. Pantallas de 320, 390, 768 y 1440 px, con casos sin JavaScript a 390 y prueba de ancho al duplicar texto. Emulación táctil y SwiftShader. No se establecen resultados de FPS, INP, dispositivos físicos, lectores de pantalla ni cumplimiento WCAG integral.

### Comparación y aprendizajes

VÉRTICE documenta una firma y propuestas ficticias con fichas de obra y presentación local. ESTRATO distingue un proyecto académico con fuente privada y entrega con JavaScript para la interacción. Aquí el centro es una selección de ejercicios originales vinculados a geometría navegable. Se preserva un modo estático de lectura. Comparación de documentación local, sin importar instrucciones ni archivos de otros pilotos y sin inferir causalidad.

Para un encargo comercial, separar los datos de dimensiones nominales de las cotas de ejecución, conservar una muestra aprobada de cada cámara, probar aislamientos de componentes que cruzan pisos y diseñar la carga estática junto al modelo. Una maqueta de gran escala exigiría otras técnicas de simplificación y una prueba física antes de fijar presupuesto. No se promueve ningún cambio global ni se persisten preferencias externas.

### Comprobación de entrega portátil

Se extrajo Ines-Valdes-Portfolio.zip en una carpeta temporal independiente. Se cotejaron los 41 archivos con el manifiesto SHA-256. Chromium abrió las cinco rutas desde disco sin servidor. En cada obra se comprobó inicio de WebGL, zoom a 1,22, aislamiento y decodificación de la planta correspondiente. En perfil se comprobó la navegación al CV. Sin errores de página ni solicitudes fallidas en esta prueba.
