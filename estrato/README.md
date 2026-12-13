# ESTRATO · Piloto 02

Demo local en español. Abrir dist/index.html o ejecutar npm start desde estrato con Node 22 y visitar http://127.0.0.1:4183/. Detener con Ctrl+C. El sitio funciona sin dependencias externas de ejecución. Requiere JavaScript para interactuar. Para consultar el PDF ver [archivo privado](docs/casa.md).

## Especificación y mantenimiento

Una página con índice y anclas. La portada cambia entre tres escenas con botones y conserva el foco. Se acepta si cada escena apunta al caso correcto, la cronología cambia de relato, la maqueta admite teclado, las seis láminas cambian y amplían, los tres puntos explican el patio y el simulador valida, confirma y permite reiniciar sin emitir solicitudes.

Editar src/index.html, main.css y main.js. El bloque académico se compone desde casa.html, casa.css y casa.js. Mantener el orden entre índice, escenas y archivos de img. npm run build combina los fragmentos y copia SVG y WebP. No editar dist a mano. El servidor admite GET local de archivos estáticos, sin base de datos. Desde catalogo-web ejecutar npm test, npm run evals y npm run verify -- estrato con Chromium y Playwright según web/README.md. La verificación parte de entradas declaradas en web.json.

## Sistema de diseño

La marca apila tres cortes oblicuos. Su repetición en la maqueta vincula la firma con las capas de construcción. Fondo papel #f6f5ef, tinta #21211d, noche #23241f y ladrillo #ac4022 para selección. El naranja #ef6337 marca secciones. Arial regular con títulos de espaciado cerrado, Courier New para fichas. Márgenes de portada 4,4 vw, interiores 6 vw. A 760 px se apilan columnas y se separa el aviso de los controles. Mantener foco visible y objetivos de 44 px en el visor. Entrada de 1,3 s, cambio de 650 ms interrumpible y apertura de patio al desplazar donde el motor lo permita. Movimiento reducido cancela transiciones. Se eligió SVG para la maqueta sin escala. No se dispone de geometría autorizada para reconstrucción 3D.

## Entrega comercial

El alcance cubre demostración, código y controles. Presentar primero el recorrido del acuario, luego la consulta de planos y por último la relación entre patio y clima. Probar el contacto eligiendo servicio y uso. No se han contratado plazos, precio, mantenimiento ni garantías de producción. Para revisión usar solo dist de una compilación limpia de 13 archivos. El build conserva archivos anteriores. Excluir copia privada, registros y PDF. No distribuir material académico. Ver [inventario](docs/fuentes.md).

Antes de publicación el responsable comercial debe validar identidad, derechos y cartera real. El equipo técnico debe definir alojamiento, accesibilidad con usuarios y dispositivos, consentimiento, destino, protección y retención de consultas antes de habilitar envíos. Conservar noindex y CSP de demo hasta otra aprobación. Para revertir reemplazar el paquete completo por la última copia verificada sin mezclar carpetas.

[Checkpoint y comparación](docs/checkpoint.md) · [Herramientas](docs/taller.md) · [Referencia](docs/base.md)
