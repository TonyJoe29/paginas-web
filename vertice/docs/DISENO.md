# Identidad y activos

## Sistema visual

El símbolo V reúne tres cortes inclinados que remiten a la unión de dos planos. La firma usa mayúsculas con espaciado de 0.13 em. El nombre del proyecto funciona como titular de portada. En fichas, una línea de datos precede a la imagen para situar escala y uso.

| Elemento | Regla reutilizable |
|---|---|
| Papel, tinta, separador | #f6f4ee, #25241f, #c5c1b7 |
| Luz y dibujo | Blanco sobre sombra en fotografía, arena #d1bc9d sobre carbón en secciones |
| Tipografía | Times New Roman o serif con interletrado de −0.055 em para titulares. Arial o sans-serif para lectura y controles. Fuentes del dispositivo sin redistribución |
| Retícula | Márgenes de 5 vw, 6 vw en móvil. Dos columnas con calles de 3 a 9 vw. Una columna hasta 760 px. Menú compacto hasta 960 px |
| Componentes | .brand, .link, .label, .project, .split, .lab y .compare. Líneas de 1 px y esquinas rectas. Círculos para controles de navegación y arrastre |
| Interacción | Teclado, foco azul con contorno blanco, botones con estado, rangos nativos, detalles expandibles y enlace de salto |

## Movimiento

Curva principal cubic-bezier(.2,.7,.2,1). Acciones de 250 a 300 ms. La cámara CSS reduce la escala de 1.045 a 1 en 4.8 s una sola vez. Al cambiar de caso el título se actualiza de inmediato y la acción entra 70 ms después. La imagen entrante se funde en 500 ms al decodificarse. No hay reproducción automática ni espera obligatoria. El recorte de entrada de imágenes usa la línea de tiempo visible solo en escritorios compatibles. La preferencia de movimiento reducido elimina animaciones y transiciones. La comparación responde directamente a la posición del control.

El HTML generado evita hidratación y peticiones de datos. Los templates de las escenas secundarias se activan bajo demanda. Las imágenes inferiores usan carga diferida nativa y srcset. El navegador decide cuánto anticipar. Sin JS se conservan las fichas, índice completo, navegación y proceso. En Horizonte hay enlaces directos a las capas. La consulta y filtros requieren JS. Sin WebGL funciona la experiencia completa. No hay Canvas, vídeo, modelo 3D, físicas ni bucle de renderizado. El encuadre fijo permite comparar dos capas sin descargar geometría. No se ofrece rotación ni validación volumétrica.

## Inventario y procedencia

Generación original para esta demostración con ImageGen integrado, 12 de diciembre de 2026. Los originales son PNG de 1672 × 941 en originales/. Derivados WebP en img/ con el mismo nombre más guion y ancho 200, 640, 1120 o 1672. Compresión mediante optimizar.cjs y Sharp con calidad 76 para miniaturas y 84 para el resto. La carpeta dist/img es una copia de distribución.

| Base | Uso y encargo visual |
|---|---|
| horizonte | Residencia de concreto frente al Pacífico, volado y alberca al atardecer |
| noche | Edición generativa de horizonte con la misma cámara aparente, ambiente azul e interiores cálidos |
| loma | Patio central de Guadalajara, árbol, celosía y ladrillo |
| bruma | Terrazas residenciales en el desierto de Los Cabos, cardones y roca |
| distrito | Esquina urbana de uso mixto con pórtico y aletas |
| origen | Patio sinaloense con barro calado, cal y sombra |
| marea | Vestíbulo de hotel abierto al mar con cubierta tejida |

El dibujo src/trazo.svg se trazó manualmente en coordenadas de la imagen principal. Los esquemas de proceso son secciones ilustrativas genéricas originales. Símbolo, icono y flechas son vectores propios en build.mjs y src/marca.svg. Las capturas de pruebas son reproducciones locales de esta demo.

No se incorporaron fotografías de terceros, tipografías descargadas, marcas de clientes ni modelos licenciados. La entrega incluye recursos generados para evaluación. No se ha verificado exclusividad, disponibilidad registral de la marca ni autorización para explotar comercialmente semejanzas. Antes de publicar revisar condiciones de uso de generación y derechos aplicables. No hay garantía de coincidencia píxel a píxel entre variantes generativas. Ninguna escena prueba ejecución, resistencia, escala o rendimiento lumínico.
