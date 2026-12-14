# Inventario de arquitectura · R02 · 14 diciembre 2026

Alcance interno para revisión de marca. Responsable del cotejo, coordinador del piloto. [Listado por archivo con bytes y SHA-256](archivos.csv). Originales externos en fuentes/. No existe autorización para publicar este portafolio. Los permisos de las fuentes conservan sus condiciones individuales.

## Fotografía de contexto

- F01 · Mazatlán / Horizonte. [Malecon from above…](https://commons.wikimedia.org/wiki/File:Malecon_from_above,_footpaths_in_sand,_art_of_the_colored_concrete_boardwalk,_golden_sand,_sea_wall,_planter,_lamp,_rocks,_orange,_yellow,_South_Mazatlan,_Sinaloa,_Mexico.jpg), Wonderlane, 11 mayo 2009, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). malecon.jpg, 3008 × 2000, 2 670 555 bytes. Autor, enlace a original y licencia, indicar recorte y color. Uso en A como archivo con saturación reducida y encuadre horizontal. Alt propuesto «Vista cenital de la playa y del pavimento curvo del Malecón de Mazatlán en 2009». Sin personas reconocibles observadas. Probar franja con playa, muro y pavimento a ambas escalas antes de considerar apertura. No acredita la ubicación de Umbral ni actualidad.
- F02 · Contexto. [Malecón de Mazatlán, 13 febrero 2024](https://commons.wikimedia.org/wiki/File:Malec%C3%B3n_de_Mazatl%C3%A1n,_13_de_febrero_de_2024.jpg), DogeGamer2015MZT, [CC0](https://creativecommons.org/publicdomain/zero/1.0/). costa.jpg, 2560 × 1184, 831 991 bytes. Mar, costa y multitud en primer plano. Retirada por protagonismo de personas sin consentimiento comprobado. Sin recorte ni uso.

## Materiales de Umbral

[Poly Haven](https://polyhaven.com/license). Cada ficha consultada señala CC0. Crédito voluntario. Se usaron los recursos originales, sin previsualizaciones del sitio. Tres JPG de 1024 × 1024 por superficie, color difuso sRGB, normal OpenGL y rugosidad lineales. Se cotejaron los diez MD5 con metadatos del proveedor. Peso por mapa en CSV. Aplicación visual en galeria.jpg, no son muestras calibradas de materiales de obra.

| ID y fuente | Autor | Aplicación y límite |
|---|---|---|
| M1 [Concrete](https://polyhaven.com/a/concrete) | Rob Tuytel | Pavimento y columnas, también muestra A. Juntas visibles, revisar continuidad de escala en caras pequeñas. |
| M2 [Wood Textured Concrete](https://polyhaven.com/a/wood_textured_concrete) | Dimitrios Savva | Intradós, huella de cimbra. Revisar repetición en losas largas. |
| M3 [Wood Floor](https://polyhaven.com/a/wood_floor) | Dimitrios Savva | Mobiliario y ensayo de filtros, también muestra A. Las juntas del suelo no equivalen a detalle de carpintería. |
| L1 [Quadrangle Cloudy](https://polyhaven.com/a/quadrangle_cloudy) | Savva Zakharov | HDR Radiance RGBE 1024 × 512, 1 671 356 bytes. Cabecera e integridad comprobadas. Reservado para prueba de luz difusa. No usado como entorno ni fondo de Mazatlán. |

## BIM externo

T01 · [Woning Lindehof](https://field-viewer.com/en/ifc-sample-files/), © 2026 Field-Viewer, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [original](https://field-viewer.com/ifc/woning-lindehof.ifc) sin cambios, copia local validacion.ifc, 3 835 141 bytes. Solo control técnico. Cabecera IFC4, crédito y cierre STEP verificados. Importación geométrica sin probar. Excluido del modelo, autoría e imágenes del portafolio. [buildingSMART Community](https://github.com/buildingsmart-community/Community-Sample-Test-Files) solicita CC BY 4.0 y datos por contribución. Se prefirió el ejemplo anterior con crédito en la cabecera. Ningún archivo del repositorio incorporado.

## Producción local

Autoría conceptual del piloto, sin licencia pública concedida. Código propio con Three.js MIT local, conservar su aviso al distribuir. No son imágenes generativas ni documentos constructivos. Ninguna escala representa un sitio real.

| ID y archivo | Tipo y uso | Lectura y restricciones |
|---|---|---|
| U0 [Modelo](../estudio/umbral.mjs) | Fuente JS R01 compartida | Dos alas y galerías. Estudio previo, resolver accesos, escaleras, habitaciones y encuentros. |
| U1 [Galería](../marca/galeria.jpg) | JPG 1920 × 1320, perspectiva para A | Patio visto entre columnas, puentes al fondo. Cámara conceptual a nivel peatonal, vegetación esquemática de ambientación. |
| U2 [Despiece](../marca/axonometria.jpg) | JPG 1920 × 1320, axonometría para B | Cuatro estratos separados sobre base de maqueta. Separación gráfica, no alturas de construcción. |
| U3 [Corte](../marca/corte.svg) | SVG de sección transversal para B | Intersección de cajas ortogonales en z = 1.5 del modelo. Sección clara y proyección gris. Sin terreno ni vegetación. No sustituye plano acotado. |
| A y B [Láminas](../marca/laminas.html#A) | Dos JPG 2400 × 1650, revisión interna | Lenguaje gráfico. A incorpora F01 con créditos y M1–M3. B usa U2–U3. Sin diseño de navegación ni aprobación de usos finales. |

## Control previo de suficiencia · BLOQUEADO para dirección

Material representativo disponible para marca. Pendiente de aprobación humana. No se ha emitido el ESTADO FOTO del director. Antes de avanzar verificar con el responsable F01 en contexto real de apertura, recortes móvil y escritorio, pie con autor, licencia, año y cambios, y finalidad documental inequívoca. Si no basta, seleccionar fotografía autorizada del contexto urbano con sombra y circulación, verificar autoría, personas, recortes y permiso. No simular fotografía de edificio construido. Completar plantas por nivel, alzados y revisión de Umbral. Para cada proyecto adicional producir las vistas y documentos de su tipología o justificar su exclusión antes de aprobar. Repetir el inventario al cambiar archivos o destinos.

## Revisión D1 · 14 diciembre 2026

La decisión [EX01](../BRAND.md) reemplaza la exigencia de foto en apertura únicamente en este encargo. El director nativo V0.4 declaró F01 PREPARADO y bloqueo de apertura bajo su contrato fijo. Responsable en modo manual adaptado. No se altera ese contrato. Estado para las tres muestras de dirección de Umbral **PREPARADO con EX01**. Alcance limitado a material representativo, no a la entrega completa.

- F01, único uso fotográfico. Perfil, archivo histórico de Mazatlán. Original íntegro en fuentes. Ensayos locales de recorte [escritorio](../direccion/pruebas/foto-1440.jpg) y [móvil](../direccion/pruebas/foto-390.jpg). Comprobados muro, arena y mosaico. No usar en portada. F02 se mantiene excluida.
- U1 y U2 conservan el rol de perspectivas conceptuales y ahora pueden abrir. U3 da referencia a los cortes de planta. U4, pasarela.webp, segunda cámara de galería. U5, modelo.webp y n0–n3.webp, axonometría y niveles con transparencia. U6, p0–p3.svg y alzado.svg. Planos de lectura derivados del mismo U0 con cajas ortogonales, sección horizontal y proyección frontal. Los niveles de habitación son modulares y repiten esquema. Sin afirmar detalle constructivo, verificación de accesibilidad ni dimensionamiento. Claves de planta y línea A–A según corte U3. Producción original conceptual del piloto, mismos permisos internos y materiales M1–M3 de U1. Sin publicación.
- Al ampliar a otros proyectos, revisar sus modelos, fotografía y correspondencia entre dibujos antes de habilitarlos. No usar muestras de Umbral para dar por terminadas las otras tipologías.
Pesos y huellas de las 14 piezas de D1.1 en [dirección](direccion.csv). n3abierto.webp retira la cubierta al aislar Nivel 03. modelo.webp queda como control de conjunto sin emplearse en portada.

## Inventario de entrega · F3

[Manifiesto de 41 archivos](entrega.csv). Tamaños en bytes, SHA-256, proyecto, origen, permiso, función y límite por recurso. Los cuatro modelos originales están en [geometria.mjs](../fuente/geometria.mjs). Los procedimientos reproducibles de proyección y cámaras sustituyen a archivos de intercambio BIM. Por obra se incluyen una axonometría de respaldo y dos perspectivas WebP, plantas por nivel, un corte y un alzado SVG. Vista y construcción comparten las piezas de la escena. Los detalles secundarios añaden cotas e interpretación editorial.

U · Umbral, vivienda colectiva y ampliación de la crujía. C · Casa Patio, planta de vivienda y muestras. I · Intersección, planta baja, superior y circulación en U. H · Horizonte, plataforma y pórtico esquemático. Uso local autorizado como demostración ficticia. Materiales CC0 M1–M3 adaptados a 256 px mediante materiales.cjs. No se ha aplicado L1, T01 ni F02. F01 aparece únicamente en perfil.html identificada como archivo de 2009. Se conservan sus datos de crédito y enlace textual en la página. La única imagen documental se recortó desde el original como contexto. Conserva crédito y licencia en toda adaptación.

Control actualizado para el alcance de la entrega local con EX01. Origen, disponibilidad, autoría, revisión visual en pantalla y variantes estáticas comprobados. Pendiente validación externa y cualquier destino distinto del local.
