# Fase III · Mazatlán V2 · 14 de diciembre de 2026

[Decisión MZ-D2.2](../creative/DESIGN.md) · [Marca MZ-B2](../creative/BRAND.md) · [Estado](../checkpoint.md) · [Resultado original](inicial.json) · [Resultado final](final.json) · [Vistas y enlaces](browser.json) · [Recorridos](recorridos.json)

## Alcance y decisiones

La portada conserva la elección directa de costa o Centro y la curva de Olas Altas. Los siete temas se pueden abrir desde Explorar en todas las páginas. El visitante puede pasar de música al teatro y su paseo, de cocina al mercado o del litoral al Acuario. Cada paseo propone tres observaciones enlazadas, sin calcular una ruta o prometer apertura. La guía de historia sigue una cronología, fiestas distingue archivo y organizador, música compara perfiles, deporte alterna cancha y costa. Se reutiliza la plantilla de lectura en algunos capítulos para mantener la orientación.

HTML generado con Node y CSS adaptable. Se eligieron enlaces, fragmentos, historial y desplegables nativos. El movimiento se limita al cambio de escala y la flecha con preferencia de movimiento habilitada. No hubo necesidad de instalar herramientas, integrar almacenamiento, SDK, mapas externos, animación de desplazamiento ni 3D. El generador y los controles usan el catálogo existente. [Evaluación de tecnologías y agentes creativos](../creative/v2/direccion/REVISION.md).

**Estado de fotografía preparado para los usos incluidos.** [20 originales comprobados](../creative/v2/contacto-v2.jpg) y [fichas](../creative/v2/CREDITOS.md). Los temas centrales tienen evidencia propia. Se retiró el uso secundario de retratos, comparaciones históricas sin tomas equivalentes y fotos específicas no verificadas del Combate Naval, coronaciones, motos, surf, carreras y ceviche. Se mantienen los textos y las fuentes. P20 representa músicos sin identificar. P03 documenta la espera sin afirmar una edición. P89 corresponde al Carnaval de 2024. P50 ejemplifica un aguachile contemporáneo. No se atribuye a una receta, puesto o barco concreto. Los créditos están también en la demo. No hay licencias de grabaciones ni autorización de publicación.

## Revisión independiente y correcciones

| Observación | Corrección y repetición |
|---|---|
| web_design_reviewer detectó que el teatro llevaba al perfil de Cruz y la Catedral quedaba detrás del destino | Anclas en la escena del teatro y el díptico de fachadas. La primera compilación verificada aún no generaba el destino del teatro y el retorno al índice de paseos no recibía foco. Se añadieron el destino y tabindex negativo al índice. Enlaces y recorridos correctos al repetir |
| La segunda decisión quedaba a 981 px en tableta y se ocultaba la Machado en móvil | Ajustar encuadre a 36svh en tableta y separar navegación en móvil. La segunda elección termina en 855 px a 768 × 900. [Antes](antes-390.png) y [después](390-index.png) |
| web_code_reviewer detectó riesgo de cargar la imagen grande a densidad 3 y anticipar fotos secundarias | Limitar la fuente móvil con picture y reducir el díptico. Comprobación adicional en las ocho portadas a 390 × 900 y DPR 3, todas dentro de 180 000 B. [Muestra](densidad-3.jpg) |
| Anclas antiguas de Carnaval vacías y créditos sin título completo | Enlace contextual al capítulo cuando se usa la antigua ancla de inicio. Títulos originales conservados junto a autor, fuente y licencia |
| La primera conversión no cumplía peso con una toma vertical | Acotar también la altura de la variante manteniendo proporciones. Regeneración completa de archivos WebP sin cambios a los originales |

## Mediciones de aceptación

16 pruebas de catálogo correctas. web-verify final en Chromium 149, Node 22.12.0, copia temporal aislada y servidor local. Huella de entradas f5d514240091fe000bdf620464fbecc846a3387278839f2314319952a050d561. El valor de revisión Git en final.json es el padre local de los cambios sin confirmar.

| Control | Resultado | Límite |
|---|---:|---:|
| CSS y JS de cliente | 8 271 B | 12 000 B |
| Mayor variante | 279 100 B | 320 000 B |
| Máxima suma inicial de fotografías observada | 412 636 B | 450 000 B |
| LCP máximo local | 2 212 ms | 2 500 ms |
| CLS máximo local | 0 | 0,1 |

Las secundarias se controlan a 120 000 B por archivo. La suma inicial usa recursos registrados antes de desplazar la vista y el tamaño de archivo, sin contar cabeceras de red. Puede variar con las políticas de precarga. Muestras a 1440, 768, 390 y 320 px, además 390 sin guion. 50 vistas, cinco grupos de recorridos, 2 015 comprobaciones de enlaces repetidas por vista. Los destinos internos se contrastan con rutas y fragmentos. Los externos se cotejan con el inventario sin probar su disponibilidad en vivo. Se revisaron foco, acceso restringido, historial, reducción y ampliación tipográfica al 200 % en 320. Sin medición de campo, pruebas con dispositivos físicos, uso de lector de pantalla o entrevistas. No se deduce preferencia de viajeros ni mejora causal.

## Recuperación

Se conservan las evidencias originales de [V1](../fase-iv/INFORME.md). Para reconstruir V1 desde la raíz del catálogo usar el procedimiento de [auditoría](../creative/v2/AUDITORIA.md) en otra carpeta. La fase IV podrá comparar ambas versiones bajo condiciones iguales. No se han cambiado los límites del catálogo ni otros proyectos.
