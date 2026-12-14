# Dirección de producto · 13 diciembre 2026
Responsable de integración del piloto. Decisión local reversible. Sin activos iniciales, testimonios, operaciones o clientes reales. Encargo ficticio mexicano. La portada expresa identidad mexicana sin atribuir procedencia del grano. Ningún contacto con terceros ni reproducción de recursos de referencia.

## Descubrir
Fuentes públicas consultadas el 13 de diciembre de 2026. Alcance de cada observación y transferencia al sitio.

| Fuente | Observación y confianza | Decisión |
|---|---|---|
| [ICCO, poscosecha](https://www.icco.org/harvesting-post-harvest-new/) y [procesamiento](https://www.icco.org/processing-cocoa/) | Alta para la secuencia general de fermentación, secado, tueste, molienda y conchado | Cuatro etapas desplegables, sin prescribir tiempos o prácticas de un productor |
| [Callebaut, cristalización](https://www.callebaut.com/en-US/callebaut-chocolate-academy/tutorials/overcrystallised) | Fuente técnica comercial sobre templado, brillo y fractura | Volver al quiebre que abre la cata |
| [CACEP, barra de chile](https://chocolatescacep.com/products/barra-de-85g-chocolate-70-con-chile-amashito) | Ficha del propio comercio con porcentaje, peso, precio e ingredientes. Alta para ese producto únicamente | Dar juntos los tres números y separar ingredientes de analogías sensoriales |
| [La Rifa en Suum](https://suum.mx/producto/chocolate-la-rifa/) | Indicio indirecto de oferta amplia de bebidas y cacao, sin datos de demanda | Limitar la elección a tres tabletas comparables de igual peso |
| [Maeve en Lapa Ninja](https://www.lapa.ninja/video/post/maevechocolate/) y [ACH en DesignRush](https://www.designrush.com/best-designs/packaging/ach-vegan-chocolate-packaging-design) | Referencias editoriales de ilustración y botánica en envolturas. Consulta de fichas, sin atribuir comportamiento al vídeo | Aplicar el grabado a una serie y repetir la mazorca en el sello, manteniendo los textos comerciales fuera del papel |
| [Awwwards, rendimiento móvil](https://www.awwwards.com/brainfood-mobile-performance-vol3.pdf#page=20) y [Apple, movimiento](https://developer.apple.com/design/human-interface-guidelines/motion) | Principios de respuesta y continuidad, sin datos del cliente | Pulsación inmediata e inversión del cambio manual |

La búsqueda de categoría y la serie conceptual se hicieron en la misma fase. El primer bodegón se encargó a partir del director antes de contrastar las referencias públicas. No se atribuye su estética a esa investigación posterior. Se omitieron Refero Styles, Land-book, Godly y Mobbin por solapamiento con los dos interrogantes de arte y respuesta. Sin extracción de pantallas.

## Definir
Hipótesis sin entrevistas. Quien busca una tableta para sí puede conocer el porcentaje pero dudar del dulzor o interpretar «frutos rojos» como ingrediente. Mostrar primero el gusto, después la receta. Acción primaria «Ver tableta», alternativa «Tabletas» para comparar y salida por cierre o Escape. Bolsa local hasta recargar. La web permite ensayar una decisión, no valida demanda, calidad física ni intención de pago.

## Desarrollar
Director nativo web_creative_director con cabecera TRIAL V0.2 y contrato de solo propuesta. Integración manual de WORKFLOW y TOOL_RADAR V0.3 de creative/v03-local a9ca213 sin cambiar de rama. V3.0 aplicado según los requisitos expresos del encargo, sin documento autónomo localizado. [Estudio sin marca ni color](docs/bocetos.html) renderizado en [920](docs/gris920.jpg) y [320](docs/gris320.jpg). Se probaron tres órdenes sin foto.

| Estructura | Originalidad y utilidad | Coherencia, acceso y coste |
|---|---|---|
| Mesa de cata, pliego con selector → comparación → proceso | Cada vuelta cambia el sabor descrito y la receta disponible. Aun con imagen vacía ya hay evidencia y acción | Elegida. Modesta gestión de foco, datos únicos y lectura lineal alternativa. Móvil da prioridad a la imagen y conserva el acceso a la colección |
| Capítulos de mazorca a quiebre → productos | Buen hilo educativo. Obliga a pasar por etapas antes de elegir | Más tomas, texto largo ocupa casi la pantalla a 320. Recuperar capítulos al final |
| Archivo de envolturas → filtro → ficha | Comparación numérica rápida, apariencia de inventario, poca pista sobre sabor | Lista accesible, filtros innecesarios para tres recetas. Retener comparación simultánea |

### Sistema visual
El mismo ángulo y luz permiten comparar la envoltura. Los tres tiempos «Al partir / Al probar / Al final» mantienen la identidad cuando se retira el nombre. Pliego 49/51, catálogo de tres columnas, cierre oscuro y lectura vertical hasta 700 px. Papel #FAF3E6, tinta #391C14, acentos #A33620, #88530B y #205575. El código cromático se duplica con texto y foto. Times New Roman o serif del sistema para nombres, cursiva para variedad, Arial o sans para lectura, cifras y navegación. Filete de 1 px, aire lateral de 4 a 7 vw y controles circulares. Sello gráfico propio sin valor certificador.
 
### Capacidades y límites
- Emil emil-design-eng para presión a 0.96, transición de 160 ms y foco visible. Apple-design ASSESS aplicado por criterio HIG, sin instalar plugin. Deslizar más de 50 px cambia una muestra al soltar. Flechas equivalentes. Fundido reversible 320 ms, panel 240 ms, reducción inmediata y desplazamiento nativo.
- Sin GSAP ni Lenis. Una transición y un diálogo no requieren cronología ni modificación del desplazamiento. Spline y Three.js no añaden datos de textura comprobables a una barra ficticia. Sin rotación automática.
- Prototipos HTML locales en lugar de Stitch remoto. Impeccable TRIAL evaluado para jerarquía y sustituido por revisor visual independiente. Taste ASSESS omitido porque ya había tres siluetas. Sin instalación ni comparación de superioridad. Caveman solo en comunicación. web-verify y verification-before-completion para la salida. Sin modificar preferencias.
- Generación integrada image_gen y compresión local WebP. [Prompts íntegros](docs/generacion.md). [Script auxiliar](docs/preparar.cjs) usa PW como ruta del módulo Playwright y ARTE opcional como carpeta de PNG de esta sesión. El sitio ya incluye los WebP y no requiere originales ni ese script para compilar.

### Inventario de src/img
| Archivo base | 560 / 1120 px en bytes | Uso |
|---|---:|---|
| oscuro | 76 076 / 316 114 | Bodegón principal, fractura y grabado |
| leche | 75 706 / 298 104 | Variación con maíz como color, chocolate claro |
| sal | 85 028 / 344 226 | Cristales y contraste azul |
| fundido | 43 754 / 128 040 | Textura de transformación |
| cacao.svg | 432 | Dibujo vectorial original para sello e icono |

Activos generados para la demostración autorizada, sin fotografías de terceros ni evidencia documental. Las tres variantes parten del primer bodegón. Recorte centrado, etiqueta alternativa de variedad y envoltura, sello decorativo oculto a tecnologías de asistencia. Las fuentes del sistema no se redistribuyen. No se otorga exclusividad, registro de marca ni autorización para publicidad real. Revisar derechos y correspondencia con producto antes de otro uso.