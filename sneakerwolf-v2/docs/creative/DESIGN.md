# Rotación local · SW2-P2 · 15 diciembre 2026

[Probar las rutas](../../prototipos/index.html) · [Escritorio](pruebas/rutas-1440.jpg) · [Móvil](pruebas/rutas-390.jpg) · [Texto ampliado](pruebas/texto.jpg)

## Alcance de la decisión

Marca SW2-B1 aprobada A dominante + B. Double Diamond parte del [brief](CLIENT_BRIEF.md) y la [investigación](INVESTIGACION.md). Pregunta de diseño para esta fase de desarrollo de alternativas — ¿qué ayuda a pasar de un par visto en redes a una talla y un total entendibles? El mismo catálogo de referencia y las mismas reglas permiten comparar recorridos. La aprobación humana de la ruta y los activos definitivos sigue pendiente.

## Control de activos previo

SW2-V1 bloqueó las 25 candidatas. Ninguna se habilitó por analogía. SW2-V2 PREPARADO y APTA exclusivamente para los usos de esta muestra local. [Registro de archivos](MUESTRA.csv) con fechas declaradas, procedencia, autor, licencia, enlace de descarga y huella. [Créditos por obra](../../prototipos/creditos.html) aplicables también a todas las reproducciones en pruebas. Fotografías documentales de Wikimedia Commons. CC BY-SA 4.0 para las imágenes de producto y sus encuadres, CC0 para f3 y c1. Se conservan las versiones recibidas. Seis huellas locales comprobadas. Solo se muestran escalas, giro de composición y recortes CSS. Lugar de toma sin verificar para fines de atribución local. Sin rostros visibles ni respaldo de personas o marcas. Sin cesión de imagen adicional acreditada. Uso externo excluido.

Codex inspeccionó visualmente el 15 de diciembre las láminas [390](pruebas/activos-390.jpg) y [1440](pruebas/activos-1440.jpg), en orden de lectura. Inspección repetida en las composiciones de compra. La clasificación se refiere a identificación visual del modelo, sin validación de SKU, procedencia de una unidad ni autenticación comercial.

| ID | Decisión por destino |
|---|---|
| a11 2601 × 1056 | Principal. Samba negro de perfil, borde suave. Silueta íntegra en apertura A, sugerencia B, comparación C, catálogo, ficha y bolsa. Evitar macro. |
| a12 3001 × 1450 | Ficha Samba. Franjas, suela y talón coherentes con a11. Mismo autor y fecha. Muestra textura y entorno con iluminación distinta, sin afirmar otro ángulo. |
| c1 4000 × 3000 | Retirada. Luz cálida y variante de otro año sin correspondencia acreditada con c5. Solo consta en control histórico. |
| c5 1920 × 1440 | Air Force 1. Perfil y talón distinguibles sobre asfalto. Mantener ambos en cuadro. |
| d1 1920 × 1280 | Cortez blanco de perfil. Cordón y contraste identificables. Conservar fondo negro de origen. |
| f3 1920 × 1200 | Contexto B. Pies y patineta legibles en el recorte. Inspiración sin identificación de artículo, persona o lugar comercial. |
| h1 1920 × 1370 | Jordan en tres cuartos, malla y acentos verdes visibles. La perspectiva impide medir proporciones frente al Samba. |

c5, d1 y h1 son esenciales para la selección, ficha, comparación y bolsa, una vista cada uno. Sin imagen, nombre, precio y controles siguen en HTML generado. Sin JavaScript hay enlaces a las fotos y créditos. Antes de ampliar la tienda hacen falta vistas por variante, prendas y campaña local autorizada. No hay modelo tridimensional autorizado y cotejado. La ampliación fotográfica aporta más información comprobable que girar una geometría ajena. Sin prueba comparativa de 3D.

## Tres recorridos

- [A · El par de hoy](../../prototipos/a.html). La campaña también vende. Perfil, talla y precio arriba, cuadrícula por marca después. Corregir talla en la bolsa sin volver a ficha. Riesgo de privilegiar un par. Acceso a Tenis siempre en cabecera.
- [B · En la calle](../../prototipos/b.html). Foto contextual, selección por forma de vestir, ritmo asimétrico de dos columnas y consejos de combinación. La ficha vuelve a la decisión de talla. Aporta contexto, añade un paso al comprador decidido.
- [C · Mesa de rotación](../../prototipos/c.html). Cambiar el segundo par manteniendo el primero. Comparar color, diferencia en pesos y rasgos visibles. Catálogo lineal y ficha con compra a la izquierda en escritorio. Demanda más decisiones iniciales.

Mation inspiró el acceso por marca, Nude la continuidad talla y bolsa, FATE el cambio de toma y Eme la lectura del conjunto. Sin equivalencias de ajuste inventadas. Desplazamiento nativo y cambio inmediato de producto. Solo el catálogo usa acercamiento CSS de 240 ms al pasar el puntero, desactivado con movimiento reducido. Sin librerías añadidas.

**Recomendación para aprobación**. A como estructura, una escena B después del par y C desde catálogo como opción. Es un juicio de diseño compartido con la revisión independiente. No se midió conversión con compradores. La combinación aún no está construida.

## Verificación

[Antes en escritorio](pruebas/antes-rutas-1440.jpg) y [móvil](pruebas/antes-rutas-390.jpg). La superposición sobre «hoy» ocultaba el remate. Se redujo el título y se separó el perfil. El fondo de botón en hover oscurecía la ficha. Se aisló el estilo de la foto. B ahora identifica la escena como inspiración. C declara escala, diferencia de precio y destino accesible de cada enlace. En 320 al ampliar texto los selectores perdían la terminación y las tallas se partían. Se apilan los pares y se redistribuyen botones. Reinspección manual en las láminas finales.

Desde sneakerwolf-v2 con PLAYWRIGHT_PATH apuntando al Playwright existente, ejecutar `node comprobar.cjs` y `node laminas.cjs`. Chromium 149.0.7827.55, archivos locales. [Primera pasada](pruebas/antes.json) y [última pasada](pruebas/despues.json). Las capturas individuales siguen el patrón ruta + ancho + pantalla. Pruebas de texto al 200 % mediante tamaño raíz y control de desborde, sin certificar zoom del sistema. Teclado parcial, emulación táctil en 320 y 390, sin lectores de pantalla, dispositivos físicos ni otros motores. Tipografías locales sujetas al equipo. El almacenamiento bajo file depende del navegador. Los archivos fotográficos conservan peso de prueba. Optimización, validación autoritativa de stock, pedido persistente y web-verify integral corresponden a la entrega posterior.

## SW2-F1 · Implementación aprobada por el usuario el 15 de diciembre de 2026

Aprobación de las rutas SW2-P2 para desarrollo completo local con B 80 % como base y A 20 % como acento editorial. Sustituye la recomendación de usar A como base. La proporción expresa jerarquía de diseño. Se conservan el nombre Rotación local y el cobalto. B estructura campaña con foto de moda y tipografía Georgia, navegación por colección, contextos de uso y fichas. A interviene en el titular condensado y la selección del par del día. Se conserva la comparación funcional en catálogo por el requisito de compra. Se descarta la apertura de C. La campaña nueva relaciona piezas concretas con la colección Cancha. Sin numeración decorativa ni secuencia obligatoria.

Sistema en sitio/tienda.css. Hueso #F6F2E9, cobalto #193AC4 y tinta #202222. Arial en compra, Impact en el par del día, Georgia en campañas. Estados mediante contraste, texto, selección explícita y tachado con alternativa. Retícula de cuatro columnas a escritorio, tres en tableta y ajuste por ancho en móvil. [Control de medios](RECURSOS.md). [Aplicación](../../README.md).
