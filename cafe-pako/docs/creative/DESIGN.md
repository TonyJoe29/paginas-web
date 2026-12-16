# Dirección digital · V1

Dirección creativa V0.5 · TRIAL · contrato BRAND 1 · rol manual · 15 de diciembre de 2026. Traspaso de una dirección ya explorada. [Encargo](../proyecto.md) y [marca](BRAND.md).

**Actualización de implementación.** Los estados de planificación al final de este documento corresponden al traspaso anterior. Firmas, fuentes locales, ilustración y recortes ya disponibles en la demo. Véanse [resultado y límites](../checkpoint.md) y [fuentes](../recursos.md).

## Referencias de la conversación

[Escala y componentes](referencias/sistema.png) · Escritorio [apertura](referencias/escritorio-1.png), [patio y carta](referencias/escritorio-2.png), [galería y llegada](referencias/escritorio-3.png) · Móvil [primera mitad](referencias/movil-1.png) y [segunda mitad](referencias/movil-2.png).

Joe corrigió A+C por A+B. La apertura amplia de A muestra la vista (B2). B presenta al dueño con relato y detalle de oficio (B1). Se descarta el recorrido C de paneles laterales porque obligaba a cambiar de panel para descubrir el contenido. El visitante puede desplazarse o saltar directamente a lo que necesita (B4). Conservar la composición del móvil V2 y la tipografía de escritorio (B3).

**Segunda pasada sobre las maquetas.** Prevalece el encargo sobre artefactos de las imágenes. Quitar el halo de la firma, reducir titulares interiores para que respiren, no repetir el logotipo al salir de portada. Omitir «Ver la carta» y «Conoce mi historia» en el cuerpo. En navegación móvil abreviar «Conoce a Pako» a «Pako». Mantener la firma grande en el pie. Revisar estas diferencias a 390 y 1440 px.

## Parámetros propuestos para construir

| Uso | Escritorio | Móvil |
|---|---|---|
| Retícula | 12 columnas desde 1024 px, márgenes 48 px | 4 columnas bajo 768 px, márgenes 16 px |
| Intermedio | Entre 768 y 1023 px, 8 columnas y margen 24 px | Pasar a una columna al perder legibilidad |
| Titulares | Anton 48–80 px | Anton 34–48 px, permitir dos líneas |
| Cuerpo y eslogan | DM Sans 18 px y 56–76 px | DM Sans 16 px y 36–44 px |
| Navegación | Localidad a la izquierda, enlaces centrales y llegada a la derecha | Cuatro atajos de al menos 44 px de alto, reflujo si no caben |

Espaciado de 4, 8, 16, 24, 32 y 48 px. Mantener juntas las imágenes de galería y separar capítulos. Alinear precios por la derecha con cifras tabulares. Evitar que los controles cambien de tamaño al recibir foco.

**Color.** Crema `#F8F3E8`, tinta `#191919`, rojo de firma y titulares grandes `#E63B25`, amarillo de acento `#F4CF58`. El rojo original sobre crema da 3,78:1. Usar `#C52F1D` para texto rojo pequeño sobre crema (5,00:1). Comprobar eslogan blanco con sombra inferior sobre cada foto, contraste mínimo 4,5:1 para cuerpo y 3:1 para titulares grandes. El estado activo también lleva subrayado.

**Movimiento.** Enlaces 160 ms, cambio de carta 210 ms, fundido manual entre fotos 480 ms. Solo opacidad y desplazamientos cortos. Cancelar el estado anterior al repetir una acción. Respetar desplazamiento nativo, sin avance automático ni temporizador de demostración. En movimiento reducido, cambios inmediatos y sin desplazamiento animado. El gesto de deslizar siempre tiene alternativa visible.

## Inventario y límites

[Inventario comprobable](../../datos/fotos.json) · Café Pako V1. Los ID 01–05 agrupan dos orientaciones cada uno. Los ID 06–11 son de uso individual y 12 queda de reserva. Cada original se identifica por nombre dentro del respaldo externo `cafe-pako-originales-v1.zip`, dimensiones, bytes y SHA-256. Sus derivados incluyen rutas relativas a sitio/, alt y punto focal. Eliminar alt redundante en usos decorativos. Mantener separación entre logo superpuesto y fotografía. La 01 horizontal deja cielo arriba a la izquierda y la vertical en el centro superior.

| Piezas | Disponibilidad para la demo | Calidad y control pendiente |
|---|---|---|
| 01–05 | PREPARADO para revisión local | PENDIENTE por uso. Comprobar horizonte, dos mesas, rótulo, ojos y manos, desayuno y bandeja en ambas orientaciones. |
| 06–11 | PREPARADO para revisión local | PENDIENTE por uso. Conservar relación de aspecto de la carta y evitar cortes de caras en galería. |
| 12 | Reserva, no distribuir | Verificar de nuevo si se activa. |
| Marca y tipos | BLOQUEADO para acabado final | Vectorizar y cotejar firmas con la lámina. Conseguir WOFF2 de Anton y DM Sans con sus licencias. Sustitución temporal por fuentes locales del sistema. |
| Mapa | Pendiente | Dibujar esquema local ficticio, rotulado y sin coordenadas reales. Mantener localidad y horarios en texto. |

Producción visual original con ImageGen dirigida por Joe en esta conversación, registrada el 15 de diciembre de 2026. Personas simuladas. Uso previsto para concepto local y ajuste de recortes en esta demo. Sin acreditación de un negocio real, cesión a terceros ni permiso de publicación. Crédito, licencias externas y vigencia para otros destinos pendientes. Codex verifica las piezas y Joe decide el alcance. Repetir el control si cambia el archivo, uso o destino.

Las maquetas son referencias visuales. La revisión independiente, la calidad de los recortes efectivos y la aceptación del resultado implementado siguen pendientes.
