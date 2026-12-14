# Inés Valdés · Entrega local y mantenimiento

## Abrir

Extraer todo el ZIP de la demo y abrir dist/index.html en un navegador moderno con WebGL 2. También funciona en disco en este equipo. Si no hay aceleración compatible, se conserva la representación estática junto a los planos y las imágenes. No se necesita cuenta, servidor, instalación o red para visitar la demo. No separar los archivos internos.

- Arrastrar sobre la maqueta para girar. Mover cambia el arrastre y las cuatro flechas a desplazamiento. Rueda, pellizco o botones + y − para zoom. Enfocar el modelo para usar flechas, +, − y 0. La flecha circular recupera la vista.
- Alternar Conjunto y Despiece o aislar un piso por su cota. En Ampliar se dispone de más espacio para manipular el modelo. Escape vuelve a la composición normal.
- Consultar planta lleva a la altura elegida. Los enlaces de dibujo cambian entre plantas, corte y alzado. Ampliar abre una lámina con zoom y desplazamiento. En las vistas de detalle, Mirar en 3D sitúa al visitante en el punto de cámara correspondiente. El giro se hace alrededor del ojo. Elegir Conjunto o Despiece para salir de esa vista.
- Proyectos lleva a la selección de cuatro estudios. Perfil contiene método, créditos, CV sintético y contacto inválido. Imprimir el perfil para exportar el CV.

## Mantenimiento

Los archivos editables están en la raíz de este proyecto, fuera de dist. No editar la salida generada. Conservar copia completa previa antes de sustituir la demo. El ZIP de fuentes incluye código, materiales usados, contratos, evidencia y el paquete web precompilado. No contiene dependencias instaladas, IFC ajenos, sesiones ni PDF privado. Los archivos de investigación no usados y los ensayos históricos se mantienen en la carpeta del proyecto local.

1. Usar Node 22.12.0 o compatible. Cambiar geometría en fuente/geometria.mjs, textos, cotas de referencia y cámaras en fuente/datos.mjs. Revisar a la vez las dimensiones del modelo, la partición de niveles en fuente/visor.js y los ejes en fuente/planos.mjs. Los SVG y detalles se generan en build.mjs con fuente/estudios.mjs. La extracción usa cajas alineadas, no sustituye un sistema CAD. Los cambios de geometría no actualizan por sí solos las cotas de referencia ni los esquemas explicativos.
2. La copia precompilada publico/app.js ya incorpora Three.js 0.187.0, OrbitControls y la licencia MIT. Para modificarlo se necesita la dependencia local ya disponible en estudio/node_modules y esbuild 0.28.1 externo mediante ESBUILD_PATH. No instalar automáticamente. La versión del paquete está fijada en estudio/package-lock.json.
3. Si cambian texturas, mantener fuente, crédito y permisos. Ejecutar node materiales.cjs para generar nueve mapas WebP internos de 256 px. Para regenerar los activos se requiere Playwright externo vía PLAYWRIGHT_PATH y Chromium. Las rutas de las variables apuntan a carpetas de módulo locales. No se guardan en la demo.
4. Para cambios del visor, geometría o cámaras ejecutar en orden node empaquetar.mjs, node build.mjs, node render.cjs y node build.mjs. Revisar visualmente los doce WebP. El modo de captura reserva el búfer de dibujo solo durante exportación. Para cambios exclusivamente editoriales de la plantilla o CSS basta node build.mjs. El compilador copia la lista de recursos sin borrar salidas previas. Si se retira una obra, generar en carpeta limpia y comprobar el manifiesto.
5. Para comprobar la entrega, ejecutar npm run verify -- architecture-student-portfolio desde la raíz Git de catalogo-web. El adaptador consume entradas declaradas y verifica dist en carpeta temporal. Revisar resultado.json y pruebas/evidencia, las vistas a 320, 390, 768 y 1440, teclado, reducción, errores, presupuestos y retornos. Conservar las evidencias revisadas con su revisión. Para inspección local HTTP, ejecutar node server.mjs desde el proyecto y abrir la URL de bucle local anunciada. Detener con Ctrl+C.
6. Antes de cualquier entrega externa revisar créditos y licencias por destino, sustituir contenido ficticio solo con autorización y volver a probar. La licencia de terceros no concede autoría de su trabajo. La aprobación solo cubre la demo local. Para revertir, volver a la copia de dist previamente verificada, junto a sus fuentes de la misma revisión.

## Límites

La escala y las cotas en metros son decisiones de diseño conceptual. El plano no certifica estructura, seguridad, accesibilidad constructiva, instalaciones ni cumplimiento legal. No se han definido emplazamientos, orientaciones geográficas, soleamiento real ni ingeniería. Las imágenes de perspectiva se renderizan con una maqueta WebGL estilizada. No son fotografía de obra. La prueba automatizada no sustituye revisión profesional o pruebas de campo.
