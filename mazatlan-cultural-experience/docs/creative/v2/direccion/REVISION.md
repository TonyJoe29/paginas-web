# MZ-D2.2 · Evidencia y límites

## Dirección y crítica

Se activó web_creative_director, Dirección creativa V0.4 TRIAL, contrato BRAND 1, modo nativo. Primera respuesta MZ-D2.1 con control PREPARADO para cuatro fotos en tres muestras y tres conceptos. Segunda pasada MZ-D2.2 con resultados de interacción y descripción de renders. El canal del director admite texto. Inspección efectiva de imágenes por el responsable en modo manual y por web_design_reviewer independiente. El director no recibió los píxeles. Recomendación condicional compartida por 01. No se ha realizado investigación con visitantes.

Se separó la crítica de las pruebas automáticas. Un revisor creativo, dos ajustes de encuadre, sin servicios de pago. No se prefijó un cronómetro ni número de consultas de investigación. Comparación descriptiva sin atribución causal.

| Evidencia inicial | Causa y acción | Repetición del responsable |
|---|---|---|
| [02 móvil](antes-movil.jpg) con titular sobre la costa | Proporción vertical forzada. Separar foto y texto y limitar altura de foto | [390 final](02-390-inicio.jpg) muestra curva, personas y pretil. Más espacio en tinta |
| [02 escritorio](antes-plaza.jpg) cortaba el quiosco | Recorte centrado. Anclar al borde superior | [1440 final](02-1440-plaza.jpg) recupera cubierta y soportes. Persiste vegetación del original |
| El enlace general podía leerse como cartelera | Renombrar como Conocer el Centro Histórico en la plaza | Las tres decisiones identifican el alcance del enlace. Sin comprobación humana |
| 03 acababa como otra ficha de lugar | Mantener comparación P04 y P11 | Díptico visible en 390 y 1440. A 320 se apila |

01 comunica mejor la relación costa y ciudad y las alternativas de visita. 02 muestra el paisaje con mayor escala y sacrifica rapidez. 03 invita a examinar la foto y exige distinguir el fragmento del lugar. Juicios editoriales, sin afirmar emoción ni conversión medidas. Repetir con personas que visitan por primera vez, regresan y conocen la ciudad. Pedir elegir lugar sin ayuda, describir lo que reconocen y diferenciar fecha del archivo de agenda. Registrar pasos, errores y recuerdo tras ocultar la imagen.

## Control técnico de prototipos

[Prueba reproducible](verificar.cjs) · [56 estados](control.json) · [Retornos](retornos.json). Desde esta carpeta ejecutar node verificar.cjs con PW apuntando al módulo Playwright disponible en el equipo. Regenera capturas actuales y JSON localmente. No requiere instalación ni servidor. Columnas de vistas en orden de ancho, propuesta, destino, ancho normal, ancho a 200 %, número de fotos, decodificación y destinos internos existentes.

- 14 estados por cuatro anchos a 900 px de alto, sin JS en página y con reducción de movimiento. Sin desbordamiento horizontal a tamaño normal y raíz al 200 %. El control de ancho no garantiza ausencia de solapamientos ni mide zoom real.
- 12 recorridos desde portada hacia Centro y Machado con activación mediante Enter y retroceso y avance. En 02 también se usa Espacio para descubrir el plan. Foco inicial visible mediante Tab, interrupción de una imagen en la rama costera y regreso por la marca probados aparte a 390 para cada versión. El foco de enlaces intermedios se dirigió programáticamente. Pendiente tabulación completa y lector de pantalla.
- El primer ensayo buscaba por error una barra antes del fragmento. Se corrigió el patrón de prueba y se repitieron los recorridos. No fue un fallo de navegación. Sin medición de LCP, CLS, contraste exhaustivo ni dispositivos físicos. La evidencia de V1 se mantiene aparte.
- Las cuatro copias de investigación suman 9 954 186 B. El prototipo local reúne estados simultáneos en un HTML, inadecuado como referencia de transferencia de producción. No se ha aplicado el presupuesto propuesto.

## Uso de tecnología

| Recurso | Disponibilidad y aplicación | Aporte, coste y límite |
|---|---|---|
| Double Diamond y V0.4 | Método aplicado y perfil nativo verificado | Divergencia y crítica, dos pasadas y revisión visual aparte |
| Marketing Skills y Branding Agent | Marketing sin verificación local. Estratega aplicado en fase I | Se reutiliza el contrato aprobado sin reabrir posicionamiento |
| Awesome DESIGN.md, Lapa, Mobbin y fuentes editoriales | Consulta pública parcial documentada en [referencias](REFERENCIAS.md) | Tiempo de investigación, sin importación ni cuentas |
| Awwwards, Godly, Refero y Land-book | Lectura insuficiente | Sin evidencia transferida |
| Impeccable, Taste Skills, frontend-design | Disponibilidad operativa sin comprobar, sin uso | Revisión estética cubierta por crítica independiente. Evitar duplicar criterios |
| Paper y Stitch | Paper registrado, no probado. Stitch sin verificar | Sin exportaciones, coste de reconstruir interacciones evitado |
| Emil y Apple-Design | Sin aplicación de paquetes o guías en este ensayo | Criterio local de movimiento funcional y reducción |
| HTML, CSS y Playwright | Ejecutados en Chromium local | Fragmentos, historial y desplegable sin guion. Coste de archivos de prueba y revisión de capturas |
| CSS frente a Web Animations | CSS aplicado en 03, API sin probar | Cambio de escala en 400 ms frente a detalle estático con reducción. Sin evidencia humana de ventaja. API añadiría lógica de eventos |
| GSAP, Lenis, Three.js y Spline | Sin verificar ejecución ni incorporar | No se requieren líneas de tiempo, control de desplazamiento ni escenas espaciales. Evitar peso y mantenimiento |
| web-verify y Web Design Guidelines | Controles acotados a prototipos y revisión independiente. Auditoría completa aplazada | No se ejercitó el adaptador de la demo V1 para atribuirle resultados V2 |
