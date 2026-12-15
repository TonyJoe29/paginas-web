# SW3-B1 · Encargo del 15 de diciembre de 2026

Tienda de demostración para el negocio físico Sneakerwolf de Mazatlán. El comprador debe reconocer la boutique, identificar una pieza documentada y completar una compra simulada como invitado. Español de México. Sin datos personales, cobros, consultas reales, administración, publicación ni funciones 3D.

## Alcance comercial

- P0. Firma original y fotos autorizadas, búsqueda por modelo, marca y categoría acreditada, filtro de tallas por variante, ficha con ampliación limitada al detalle disponible, disponibilidad y alternativas, bolsa persistente, entrega, pago y confirmación simulados, historial y seguimiento local. Identificar precios, tallas, SKU y existencias como ejemplos. No presentar lanzamientos históricos como novedades.
- P1. Exploración rápida y conjuntos cuando la correspondencia sea exacta. La foto M admite contexto de ropa. Falta confirmar el modelo para venderla desde el conjunto. Sin atribuir las piezas del fondo. No hay accesorio documentado para venta.
- P2. Mejoras de interacción con valor probado. Ninguna dependencia nueva. Cero WebGL, librerías o modelos 3D, incluso ocultos. No trasladar fotos de Commons o artículos ficticios de V2.

## Hipótesis de operación para probar, sujetas a aprobación

Envíos nacionales estándar $149 MXN, 3–6 días hábiles, sin costo desde $2,500 MXN de mercancía. Exprés $249 MXN, 1–3 días hábiles sin descuento. Recogida en Mazatlán $0, disponible tras aviso simulado de preparación en 1–2 días hábiles. No guiar a una dirección sin confirmación vigente. Mostrar costo antes de confirmar. Tarjeta de prueba o transferencia simulada sin campos de pago. Seguimiento por estados locales de preparación, tránsito y entrega, o listo y recogido. Cambios o devoluciones de prueba durante 15 días naturales desde la recepción, artículo sin uso y con etiquetas, revisión de disponibilidad para cambios, reembolso de prueba. Sin instrucciones de envío real. Todos estos términos requieren revisión comercial y legal antes de uso real.

## Reutilización prevista

Conservar de V2 la transacción de IndexedDB, revisión de bolsa, idempotencia, historial, cantidades y controles de prueba. Crear base independiente y SKU estables. Recalcular envío en la misma transacción, guardar método, costo, subtotal y total en centavos. Adaptar filtros y recuperación de foco. Extraer funciones específicas, sin copiar la aplicación completa, sus medios ni sus pruebas 3D. Se conserva la evidencia histórica [V2](../../../sneakerwolf-v2/docs/validacion/resultado.json), que no acredita comportamiento de V3.

## Pruebas de aceptación

Buscar VEJA con filtros y volver sin perder posición. Elegir talla agotada y recuperar otra sin sustitución automática. Agregar dos variantes, modificar cantidades y recuperar tras reiniciar. Probar $2,499.99 y $2,500.00 y alternar recogida, estándar y exprés. Rechazar precios alterados, inventario insuficiente y pedidos simultáneos sin descuento parcial. Confirmar y repetir clave sin duplicar. Probar los dos tipos de seguimiento. Sin tráfico de pedidos ni formularios. Recorrer con teclado, toque y movimiento reducido, texto al 200 %, pérdida de imagen y sin JS. Capturas de inicio, catálogo, ficha y bolsa a 390 y 1440, control a 320 y 768. Objetivos iniciales locales de 850 KB de primera carga, LCP de 2.5 s y CLS de 0.1 como máximo. Dos correcciones visuales por ronda, con revisión independiente y web-verify desde el catálogo después de la implementación.
