# Sneakerwolf V2 · Descubrimiento comercial SW2-B1
14 diciembre 2026 · Codex · catálogo 928f353 · Double Diamond V4.6 · Revisión de marca pendiente

## Decisión del responsable
1A, 2A y exclusión de la administración confirmadas en conversación. Una boutique multimarca para el comprador final. El objetivo es completar una compra simulada de artículos documentados sin salir de la tienda. Español de México y precios de ejemplo en MXN. Solo local, sin captación de leads, mensajes, cuentas obligatorias, pagos, pedidos reales, datos personales o panel administrativo. El negocio real se distingue de la hipótesis de comercio electrónico. Ninguna prueba aquí acredita facturación, clientela o convenios de distribución.

No se ha fijado plazo ni presupuesto monetario. Cero compras, instalaciones, publicación y cambios globales. Desarrollo posterior condicionado a aprobaciones. V1 e Inés Valdés son referencias de evaluación de solo lectura.

## Evidencia propia
Autor Sneakerwolf_Mzt. Evidencia observada en navegador el 14-12-2026 en esta conversación y contrastada con el registro de V1. El nuevo intento por web y navegador integrado falló. Confianza limitada a los anuncios originales. No se trasladan imágenes ni cifras volátiles.

| ID | Registro | Alcance y validación |
|---|---|---|
| H1 | [Perfil](https://www.instagram.com/sneakerwolf_mzt/), categoría tienda de ropa, destacado Clientes | Permite investigar comunidad. No demuestra compras de personas famosas, edad ni demanda. |
| H2 | [Apertura en Mazatlán](https://www.instagram.com/sneakerwolf_mzt/reel/DEjB0XZMpmG/) anunciada en Av. del Delfín 6304 | Confirmar domicilio, horarios y operación antes de orientar una visita. |
| H3 | [Citas por mensaje, 24 enero 2025](https://www.instagram.com/sneakerwolf_mzt/p/DFOaIzSSswX/) y [pedidos anteriores](https://www.instagram.com/sneakerwolf_mzt/reel/CyHYY02vaG9/) | Antecedente de venta asistida. La venta directa es la decisión del encargo V2. |
| H4 | [Yeezy Slide, agosto 2023](https://www.instagram.com/sneakerwolf_mzt/p/Cwi24tVOUPB/), [Jordan 1 Black Patent Gold, diciembre 2024](https://www.instagram.com/sneakerwolf_mzt/p/DD8WR1Op06-/), [VEJA Campo, febrero 2025](https://www.instagram.com/sneakerwolf_mzt/p/DGEI2YjymW9/) | Referencias históricas. No deducir color exacto, SKU actual, disponibilidad ni autenticidad. |

## Compradores y tareas por validar
| Situación | Duda que frena | Recorrido deseado | Señal de éxito |
|---|---|---|---|
| Llega desde redes con un modelo en mente | ¿Existe en mi talla y color? | Buscar por marca o modelo, filtrar talla, comparar dos opciones, elegir variante y pagar en modo demo | Reconoce la variante en el resumen y conserva sus filtros al volver. |
| Quiere un conjunto para salir | ¿Qué combina y cuánto suma? | Abrir colección, revisar caída de prenda y perfil del par, agregar ambos en tallas distintas | El total cambia correctamente al quitar una pieza. |
| Descubre un estilo en una persona | ¿Es la misma pieza o solo se parece? | Abrir Comunidad, distinguir acreditación y editorial, ir a la referencia exacta o una alternativa identificada | Explica la relación sin inferir compra o patrocinio. |
| Encuentra una talla agotada | ¿Tengo que empezar de nuevo? | Cambiar variante o ver opciones disponibles sin perder la bolsa | Recupera el recorrido sin añadir una unidad inexistente. |

No hay entrevistas ni datos de conversión. En prueba moderada registrar tareas completadas sin asistencia, errores de talla, abandonos y reconocimiento de simulación. En pruebas deterministas exigir los cuatro recorridos completos y ningún pedido duplicado o cargo. Sin analítica externa.

## Arquitectura de información propuesta
Acceso directo a búsqueda, categorías y bolsa desde cualquier área. Inicio reúne campaña vinculada a producto, novedades, colecciones y selección. Catálogo agrupa tenis, playeras, sudaderas, pantalones, shorts y accesorios. Marca, talla, color y precio atraviesan las categorías. Novedades y colaboraciones son selecciones de referencias existentes. Comunidad conduce a productos. La ficha conduce a bolsa, revisión y confirmación. Ayuda explica tallas y simulación. La información de Mazatlán se mantiene separada de condiciones comerciales no verificadas.

## Alcance y aceptación para desarrollo
**P0**. Catálogo propuesto de 25 referencias diferentes. Ver [plan de surtido](SURTIDO.md). Condiciones simuladas visibles en catálogo, ficha, bolsa y confirmación. Compra invitada con datos sintéticos predefinidos. La bolsa conserva variantes al recargar. Los productos reales exigen documentación y material autorizado.

| Prueba | Resultado esperado |
|---|---|
| Buscar con o sin acentos, filtrar por categoría, talla, color, precio y ordenar | La misma variante satisface todos los filtros. Cero resultados ofrece limpiar filtros y recuperar la lista. |
| Abrir, comparar y volver | La ficha muestra varias imágenes ampliables del color correcto, descripción, modelo, talla con sistema explícito, importe y relacionados. Volver conserva la posición. |
| Elegir talla o color agotado | Explicar el bloqueo junto al selector y sugerir otra combinación. Sin sustituciones automáticas. |
| Agregar tenis y ropa, cambiar cantidades, quitar, recargar | Cada SKU ocupa su propia línea. La cantidad se suma solo para el mismo SKU. Mostrar cantidades, subtotales y total en centavos convertidos a MXN. Bolsa vacía recuperable. |
| Intentar exceder stock desde otra pestaña o confirmar dos veces | Revalidar todos los SKU y precios desde la fuente local, rechazar sin descuentos parciales y conservar la bolsa. Una clave de pedido repetida produce una sola confirmación y un solo descuento. |
| Confirmar y reiniciar | Persiste la reducción de stock y el comprobante local. El comprobante identifica simulación sin cobro ni entrega. Ningún dato bancario o de contacto. |
| Repetir íntegro a 390 px y con teclado | Foco y errores comprensibles, controles táctiles, reducción de movimiento, 320/768/1440 y texto al 200 %. Comparar con vistas sin animación y fallo de imagen. |

Sin panel de control. Inventario y pedidos siguen siendo necesarios para coherencia de compra. Propuesta pendiente de ensayo con un único almacén transaccional en el navegador para la demo de un dispositivo. Un solo módulo calcula totales, valida y confirma. Limitar persistencia al origen y perfil. Reiniciar datos de prueba con perfiles aislados. No atribuir protección de servidor, persistencia tras borrar datos ni stock compartido entre dispositivos. Si se requiere operación real, replantear arquitectura. El adaptador del catálogo exige conexiones y formularios bloqueados.

**P1**. Conjuntos comprables por pieza, vista rápida si reduce pasos, colaboraciones documentadas, Comunidad y animación interrumpible. **P2**. Un solo par 3D bajo demanda si coincide con la ficha, aporta una vista difícil de mostrar y tiene alternativa fotográfica. Descartar el visor ajeno de V1. Sin modelo aprobado, mantener fotografía. Antes de implementar fijar red, CPU, pantallas y límites de carga inicial, fotos, memoria, geometría, llamadas de dibujo y FPS.

El usuario valida identidad y alcance. Codex verifica trazabilidad y prepara muestras. Titular y autores deben acreditar derechos y relación con compradores reales. Las tareas administrativas previstas originalmente quedan retiradas por decisión expresa.

