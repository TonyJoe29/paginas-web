# Project Intelligence Report · avance K2 r1

14 diciembre 2026 · catalogo-web/kaizen-pilates-v2 · base 8f330fccd79efe40686be2e4963f0577b1d4afc3, idéntica a git ls-remote origin HEAD. Sin instalación, gasto, publicación ni envío. [Alcance y fuentes](CLIENT_BRIEF.md) · [Activos](ACTIVOS.md) · [Decisiones](BRAND.md).

## Ejecución y decisiones

- Master Prompt V4.6 y Creative & Branding Stack V1.0 consultados en web/creative-director. Double Diamond hasta definición. Caveman 0.1.0 para comunicación. Sin cambios globales.
- Activación nativa marca, perfil web_brand_strategist. Cabecera recibida «Estrategia de marca V1.0 · TRIAL», modo nativo, CLIENT_BRIEF K2 r1. Extracto F1–F4 sin imágenes. Recomienda A por contradicción de sede y menor dependencia de catálogo. Integración añadió la mención de dúo de F2 como pista y eligió blanco frío y acentos para distinguir el umbral. Elección humana pendiente.
- web_creative_director V0.5 TRIAL, contrato BRAND 1, perfil disponible y archivo comprobado. Sin activar hasta aprobación. Luego doble control por uso, tres propuestas con prototipos móvil y escritorio, crítica de renders, revisión independiente y segunda aprobación antes de implementar.
- [Awesome DESIGN.md, VoltAgent](https://github.com/VoltAgent/awesome-design-md) y [Taste Skills, Leonxlnx](https://github.com/Leonxlnx/taste-skill), consulta pública 14/12, ASSESS, sin importar código. El primero organiza jerarquías tipográficas, aplicada distinción entre pregunta y datos en ambos tableros. El segundo plantea pruebas de composición y titulares en varias anchuras. Se reserva esa prueba para prototipos, descartada altura fija por riesgo con texto ampliado. Sin atribuir mejora cuantitativa.
- Impeccable local 4.13.8 adaptado y emil-design-eng disponibles, sin aplicar hasta contar con interfaz y movimiento. Criterios Vercel locales pendientes de revisión de código y pantalla. Paper listado sin comprobar destino de sincronización, Stitch sin herramienta visible. Se usó SVG local para evitar transmisión.
- web-verify consultado desde raíz Git. web/estatico.mjs limita rutas y V2 aún carece de frontend y adaptador. Sin ejecución de verificación integral ni E2E. No modificar el adaptador del piloto.

## Inspección y corrección

Windows, Node 22.12.0, Playwright 1.61.0 disponible en caché, Chromium 149.0.7827.55. Abrir A.svg y B.svg como archivos locales con ventana 1200 × 760, escala 1, capturar PNG y revisar también a mitad de tamaño. El intento de insertar estilo HTML en SVG falló, se ajustó el tamaño en memoria sobre la raíz SVG. Repetición correcta. Ningún texto superó el extremo derecho en el control de límites.

Revisor independiente web_design_reviewer, tarea revision, inspección de ambos PNG iniciales. [A inicial](A-inicial.png) escasa distancia entre dos letras, aumenté interlineado 12 px en [A](A.png). [B inicial](B-inicial.png) sugería clases diferentes sin acreditar, sustituí preguntas en [B](B.png). Segunda inspección de Codex sin recortes ni esa presuposición. La preferencia del revisor por A no constituye aprobación.

## Comparación y preparación comercial

[V1 revisada, 13/12](../../../kaizen-pilates/docs/checkpoint.md) registró 116182 bytes, CLS 0 y LCP de 188 y 108 ms a 1440 y 390 respectivamente. Tenía consulta, ubicación con advertencia y foto ilustrativa. Datos históricos sin nueva medición. V2 solo tiene estudios de marca. No hay victoria visual, técnica ni comercial demostrada. Aplicar protocolo de CLIENT_BRIEF en copias desechables y comparar identidad, veracidad, fotografía, orientación y consulta con tareas idénticas. No apta para uso comercial.

Aprendizaje provisional. Una coincidencia telefónica no resuelve la entrada. Si se confirma una sede única y la dificultad dominante es elegir actividad, repetir contraste con B. Sin inferir preferencias generales.

## K2 r2 · 14 diciembre 2026

Usuario elige B para demo local fotográfica. F6 y F7 consultadas directamente en Chrome mediante control del navegador. Corrección de F5, enlace antiguo inactivo, cuenta coincidente por dirección y material visual. [Selección por pieza](ACTIVOS.md). Sin reproducción.

Activación direccion, web_creative_director. Dirección creativa V0.5 · TRIAL · Contrato BRAND 1 B · modo nativo · K2 r2. Revisión textual con I1–I4. Para K01–K06 dictamen BLOQUEADO y calidad PENDIENTE por falta de archivos autorizados y recortes. Inspección de referencias por Codex. Retiro K06 opcional por falta de panorama. Siguiente control tras recibir originales y permisos, comprobar encuadres en móvil y escritorio. Sin propuestas digitales todavía.

## K2 r3 · 14 diciembre 2026

Autorización del estudio declarada por usuario para sus fotografías en demo privada. Chrome pageAssets sobre galería F6, selección por ID para evitar cambios de orden. Cuatro JPEG locales. [Control por uso](ACTIVOS.md) y [rutas](DESIGN.md). Dirección creativa V0.5 TRIAL, BRAND 1 B, modo nativo, agente arte en dos pasadas, propuesta y crítica textual con inspección de capturas atribuida a Codex. Revisor independiente web_design_reviewer, tarea critica, inspeccionó comparativa y consulta B en móvil. Sin aprobación automática.

Impeccable local, revisión de jerarquía y recorte. Emil, pulsación, diálogo breve y reducción. Criterios del catálogo inspirados en Vercel, teclado, foco y error. [Antes](../prototipos/inicial/) y [después](../prototipos/comparar.html). A eliminó margen excesivo, B cambió Índice redundante por Clases, C reforzó degradado. Contraste sobre fondo con texto transparente en Chromium a 320, 390, 768 y 1440 por 844, mínimo estimado 6,9 a 1 entre seis zonas medidas en C. La consulta perdía cambios. Ahora conserva la frase añadida al alternar modalidades durante la revisión del borrador. Sin persistencia al cerrar.

Desde raíz Git con PLAYWRIGHT_PATH del entorno local, ejecutar node kaizen-pilates-v2/docs/prototipos/revisar.cjs. Una espera inicial de navegación inestable se sustituyó por comprobar la salida real del detalle. [36 vistas finales](../prototipos/resultados.json), cuatro anchos con movimiento reducido, tres rutas, portada, detalle y consulta. Pruebas de error, recuperación, Escape, cambio de modalidad y edición. Comparador cargó seis capturas. Sin dispositivo físico, auditoría completa al 200 %, prueba con lector de pantalla, comparación nueva de rendimiento o verificación de entrega final. Sin publicación.

## Cierre K2 r4 · 14 diciembre 2026 · demo privada

Usuario aprueba dirección C sobre marca B. [Contrato y descartes](DESIGN.md) · [Inventario y permisos](ACTIVOS.md) · [Fuentes F6 y F7](CLIENT_BRIEF.md). La entrega se limita a kaizen-pilates-v2. Base Git 8f330fc. V1 intacta según git diff HEAD y estado sin cambios en su ruta. Cero instalaciones y sin publicar.

### Evidencia final

- [Web-verify](../entrega/resultado.json) · Node 22.12.0, Playwright 1.61.0 instalado en caché, Chromium 149.0.7827.55 en Windows. Ejecución bff18ecf-047d-46b7-b730-07a26295d17b. Paquete 7 archivos, 820549 bytes. 5 vistas, 5 recorridos y 68 comprobaciones de enlaces contando repeticiones. Sin errores. LCP máximo 408 ms y CLS 0 en esta pasada. Los destinos externos se cotejaron sin abrirlos durante las pruebas.
- [Navegador](../entrega/browser.json) · [Recorridos](../entrega/recorridos.json) · [Móvil](../entrega/390-completa.jpg) · [Escritorio](../entrega/1440-completa.jpg) · [Sin guion](../entrega/390-sin-js-completa.jpg) · [Consulta](../entrega/consulta.jpg). Teclado, Escape, retorno del foco, cambio de modalidad, validación y conservación de ediciones. Galería atrás y adelante. Reducción de movimiento sin animaciones activas en 24 cuadros observados. Apertura directa local comprobada con foto y JavaScript activos.
- Adaptador desarrollado por agente verificacion. Codex ejecutó las pruebas, inspección visual y comprobaciones de datos. npm test pasó 16 de 16. npm run evals validó el archivo histórico, sin evaluar de nuevo este sitio.
- Revisor web_design_reviewer revisionfinal y hallazgos parciales de web_code_reviewer codigo detectaron que privada aparecía activa pero la consulta abría vacía. Se sincronizó modalidad, reservando la pregunta abierta para la primera visita sin elección. El cambio de modalidad ahora actualiza la frase estándar o avisa si se personalizó, sin sobrescribir la edición. Se añadieron regresiones. El revisor visual sugirió priorizar los aparatos en móvil. Se cambió el encuadre de 50/52 a 30/65 y se inspeccionó de nuevo. [Antes](../prototipos/C390.jpg) · [Después](../entrega/390.jpg). La primera pasada automática ya pasaba, pero faltaban esas comprobaciones. Se repitió web-verify sobre la corrección.
- El agente de rendimiento y el de código se interrumpieron por límite de créditos. La comparación la completó Codex. No hubo dictamen independiente final de rendimiento, seguridad o movimiento. La comprobación local cubrió CSP, recursos, teclado y reducción. No certifica accesibilidad, dispositivo físico, lector de pantalla, zoom exhaustivo ni comportamiento en producción.

### V1 frente a V2

[Prueba reproducible](../comparar.cjs) · [40 mediciones](../comparativa.json). Mismo Chromium local, sin limitación de CPU ni red artificial, HTTP de bucle local, orden alternado, cinco contextos nuevos por combinación y segunda página en cada contexto con caché de una hora. Mediana y p75 de LCP en ms por rango más próximo. CLS máximo 0 en ambos. Los bytes de red reportados por el navegador incluyen sobrecarga estimada.

| Ventana | Versión | Fría mediana / p75 | Con caché mediana / p75 |
|---|---|---|---|
| 390 × 844 | V1 | 132 / 136 | 136 / 144 |
| 390 × 844 | V2 | 176 / 180 | 172 / 176 |
| 1440 × 900 | V1 | 128 / 144 | 136 / 136 |
| 1440 × 900 | V2 | 176 / 212 | 200 / 212 |

V1 transfirió 117082 bytes en frío y V2 626681 en ambas ventanas. V2 añade 44 ms y 48 ms de mediana fría. La decisión favorece cuatro fotos del estudio, exploración manual y consulta editable dentro del presupuesto de 1 MB y LCP de 2500 ms. El caché no garantizó menor tiempo de pintura. La referencia V1 usaba imagen ilustrativa, oliva y lino, preguntas y salida directa a canales. V2 abre con ambas modalidades visibles en móvil, integra la dirección contrastada y permite revisar el mensaje localmente. Las pruebas no miden conversión, ventas ni preferencia real de clientes.

### Disponibilidad comercial

Lista para demostración privada. Antes de publicar, ampliar derechos de imagen, confirmar acceso, vigencia de las fotos, oferta y canal de atención con Kaizen, y definir recepción y tratamiento de consultas. Sin tarifas, disponibilidad en vivo ni envío. Las imágenes de 2024 documentan la sede fotografiada. Sin fotos de personas, exterior ni panorama atribuido al estudio.

## K2 r5 · GitHub · 14 diciembre 2026

El [permiso para GitHub](ACTIVOS.md) amplía el destino de las fotos sin cambiar la demo ni habilitar reservas. Pruebas repetidas sobre dc07857 con la misma huella de r4. web-verify registró 5 vistas, 5 recorridos, 68 comprobaciones de enlaces, LCP máximo 316 ms y CLS 0.
