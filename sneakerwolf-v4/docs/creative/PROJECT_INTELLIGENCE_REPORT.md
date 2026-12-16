**Entrega vigente** · [35 productos con 167 fotos oficiales](SELECCION.md). Se mantienen ocho fichas y se incorporan 27 sustituciones de demostración. Los informes anteriores documentan la selección histórica.

**Actualización vigente** · [Cruce del archivo corregido](COTEJO-SKU.md). 8 productos con 44 fotografías de fabricante y 27 pendientes. Autorización para demo local. Las cifras y decisiones anteriores se conservan como historial.

[Actualización final de V4 y evidencia](CIERRE.md) · [Aprendizajes](LECCIONES.md). El informe previo se conserva como antecedente.

# Sneakerwolf V4 · Informe de proyecto · 15 diciembre 2026

Entrega local SW4-F2. [Diseño aprobado](DESIGN.md) · [Comparación](../../comparar.html) · [Pantallas](../validacion/f2.jpg) · [Resultado](../validacion/entrega/resultado.json) · [Evidencia de recorridos](../validacion/entrega/recorridos.json)

## Decisión y materiales

El usuario eligió A sobre la base 546ee1a. Después pidió retirar fotografías de Instagram y conservar sin fotografía todas las fichas sin coincidencia exacta. Esta decisión sustituye los criterios de imágenes de [la fase de prototipos](PROTOTIPOS-P2.md). Los informes, autorizaciones, dimensiones y CSV de esa fase son antecedentes. La única pieza conservada del perfil es el logo original sin alterar, como firma de la tienda. La comparación histórica muestra V3 en su propia columna.

[Inventario vigente por imagen](FABRICANTES.csv). Consulta de fichas oficiales en Chromium, contraste con producto y color del registro histórico y control SHA-256 de las 35 imágenes. Se verificaron diseño, silueta, color y posición de detalles. No se certifica código de fabricación de la unidad física. Las imágenes de marca carecen de autorización confirmada para difusión comercial. Se mantienen en la demo privada, fuera de Git. Sin fotos generadas. El fotógrafo individual no consta. Las cinco vistas de Nike SB se ajustaron proporcionalmente para entrega en navegador a 1150 px de ancho. El resto conserva la imagen recibida del sitio de marca.

- Converse Play. [Negro](https://converse.com.mx/tenis-tipo-bota-negros-converse-x-cdg-chuck-70-unisex-de-lona-a08791c.html), [marfil](https://converse.com.mx/tenis-tipo-bota-hueso-converse-x-cdg-chuck-70-unisex-de-lona-a08792c.html) y [gris](https://converse.com.br/converse-x-comme-des-garcons-play-chuck-70-cano-alto-grande-ci10580003-cinza). Se descartó el corazón pequeño centrado en el lateral.
- VEJA Campo. [Blanco y negro](https://www.veja-store.com.br/p/campo-leather-white-black-CP0501537.html) y [blanco y azul](https://www.veja-store.com.br/p/campo-leather-white-california-CP0503121.html). Se descartó Nautico por suela oscura.
- Nike Dunk Low Panda y [Nike SB Dunk Low × Run the Jewels](https://www.nikesb.com/the-vault/sail-box-era/run-the-jewels), ambos de archivo. Se excluyó el modelo alto rosa.
- [28 fichas pendientes](PENDIENTES.csv). Se conserva la compra de prueba según estado anterior. Sin galerías vacías. Rechazados gráficos diferentes, sustituciones por marca y temporadas sin comprobar. No se accedió a contenido protegido ante denegaciones.

## Método, revisiones y evidencia

Master Prompt V4.6, Creative & Branding Stack V1.0 y Double Diamond. [Investigación](REFERENCIAS.md), [encargo](CLIENT_BRIEF.md) y [registro de activaciones de prototipo](PROTOTIPOS-P2.md). El asesor de marca marca4 refinó la identidad y dir4 contrastó las dos retículas. Tras la elección, dir4 realizó crítica textual de la nueva campaña y del recorrido largo en ropa. Se añadió un salto a calzado para conservar desplazamiento continuo. El responsable inspeccionó capturas y comparó variantes. El revisor de diseño rev4 señaló la acción de talla oculta en móvil y la altura de las filas. Se ancló el botón y se unieron modelo y color. [Antes](../validacion/A390ropa.jpg) y [después](../validacion/entrega/a390ropa.jpg).

Revisión estática independiente de codigofinalv3. Se corrigió la pérdida de fotos al ordenar y la talla agotada que permanecía tras compra rápida. Playwright verifica ambos casos. Caveman para comunicación, Impeccable y emil-design-eng en prototipos para composición y controles. PowerShell y Node para aislar la copia, inventariar, compilar y servir. Web y Chromium para consultar imágenes oficiales. web-verify para comprobar la demo aislada. Ningún cambio global, instalación, 3D, publicación o transmisión de pedidos.

## Resultado

Ejecución bbf361c9-5f97-413d-ad18-82d76dde9da5 con npm run verify -- sneakerwolf-v4. Chromium 149, 320, 390, 768 y 1440 px y respaldo sin JS a 390. 22 etiquetas de comprobación, 234 destinos revisados incluyendo repeticiones. [Métricas](../validacion/entrega/browser.json). Carga local inicial 230 777 bytes, LCP máximo 272 ms y CLS 0. Recorrido táctil y teclado, movimiento reducido, menú, galería, compra mixta, filtros, perfil, reinicio de Chromium, historial, duplicados, concurrencia y contingencia de imagen. Se abrieron las 35 fichas en móvil y se decodificaron las 35 imágenes. Se conservan las 124 variantes simuladas, 27 fichas de demostración y 8 de archivo.

[Contraste de tarea](../validacion/comparacion.json). A 390 × 844 y 1440 × 900, buscar Converse, elegir 25 cm y agregar el par negro resultó en $3,690 MXN en V3 y V4. V3 conserva mayor cobertura fotográfica. V4 añade filtros independientes, favoritos y presentación de estudio. El informe del portafolio Inés Valdés sirve como referencia de continuidad de navegación y detalle. No se hizo prueba comparativa con usuarios ni se afirma superioridad visual. La ausencia de fotografía de prendas limita la experiencia editorial de portafolio. Las métricas locales no predicen la red móvil. Pendiente revisión en Safari y teléfonos físicos.

Lista para demostrar la compra local. Para producción se requieren permisos, referencias oficiales faltantes, local y horarios comprobados, precios, existencias, políticas, privacidad, pagos e infraestructura comercial. Sin datos reales.
