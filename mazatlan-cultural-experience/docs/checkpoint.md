# V2 · Fase III implementada localmente · 14 de diciembre de 2026

Aprobación expresa del usuario para MZ-B2 A, MZ-D2.2 opción 01 y presupuesto fotográfico. [Resultado y límites](fase-iii-v2/INFORME.md) · [Control final](fase-iii-v2/final.json) · [Créditos](creative/v2/CREDITOS.md). La demo incorpora 10 páginas, cinco paseos y 20 fotos. Ejecutar node build.mjs para reconstruirla. V1 recuperable en b670f6ee41cfcfbbc138cb42f08b3ff050bf8e85. Sin cambios globales, publicación ni push. La evaluación comparativa formal de fase IV queda pendiente.

# 14 de diciembre de 2026 · MZ-D2.2 pendiente de elección

Usuario aprobó MZ-B2 A el 14 de diciembre. Director V0.4 nativo en dos pasadas. [Decisión y capturas](creative/DESIGN.md) · [Evidencia](creative/v2/direccion/REVISION.md).

- 01 elegir Centro, abrir Machado y consultar contexto. Si se eligió costa, volver a elegir.
- 02 avanzar por la crónica, desplegar visita. Si se pierde el hilo, saltar a Plaza o volver con historial.
- 03 abrir arcos y comparar sombras. Si se pierde la orientación, usar Lugares. Si falta una imagen, la marca vuelve al inicio en las tres muestras.

Prueba local de 12 recorridos y 56 vistas. Pendiente elección humana de propuesta y presupuesto. No implementar ni publicar. Verificar imágenes adicionales por experiencia.

---

# Mazatlán V2 · 14 diciembre 2026 · Decisión de marca pendiente

[Auditoría y recuperación V1](creative/v2/AUDITORIA.md) · [MZ2-01](creative/CLIENT_BRIEF.md) · [MZ-B2](creative/BRAND.md) · [14 fotografías](creative/v2/contacto.jpg)

Recomendación A, A la vuelta del mar. Alternativa B, La ciudad que se reúne. El usuario debe aprobar la identidad antes de activar V0.4 y revisar las necesidades fotográficas restantes. MZ-D1, demo y pruebas de V1 intactas. Sin publicación.

---

# Mazatlán · estado del 14 diciembre 2026

**Fase IV · verificación y mejora continua cerradas para demo local.** [Informe comparativo y prioridades](fase-iv/INFORME.md) · [Base](fase-iv/base.json) · [Resultado final](fase-iv/final.json).

Autorización del usuario el 14 de diciembre de 2026 para verificar, corregir y comparar. Se mantienen MZ-B1 B y MZ-D1 02. Huella inicial e8d9b36a, final e3290a63. Recuperación al volver de 0/12 a 12/12, ancho con texto ampliado de 362 a 320 px, acceso al organizador separado de la historia de Carnaval y regresiones ampliadas. Los seis perfiles de revisión intervinieron. Sin publicación. Las cifras de fase III y las huellas históricas siguientes corresponden a sus cortes originales.

## Archivo de fase III

**Fase III · demostración local implementada y verificada**. Ruta única mazatlan-cultural-experience. [Portada](../dist/index.html) · [Guía técnica](../README.md) · [CLIENT_BRIEF MZ-01](creative/CLIENT_BRIEF.md) · [BRAND MZ-B1](creative/BRAND.md) · [ACTIVOS](creative/ACTIVOS.md) · [DESIGN MZ-D1](creative/DESIGN.md).

El usuario aprobó el 14 de diciembre de 2026 la propuesta 02, Olas Altas, tres tiempos, y DESIGN MZ-D1 para implementación. Sigue vigente la marca B, Ciudad en celebración. No autorizó publicación. HEAD 1e93a12 idéntico al remoto al inicio. Sin cambios fuera del proyecto ni instalaciones. Proyecto sin commit.

## Implementación y controles

Cinco crónicas, 19 capítulos navegables, tres paseos con nueve paradas y una página de fuentes. Cada crónica conserva la estructura 02. En anchos pequeños se omite la repetición lateral de fechas, conservando las del relato. Recursos locales, apertura desde disco comprobada sin JavaScript en Chromium a 390 px, inicio → primer paseo → fachadas → inicio. Sin fotografías disponibles con licencia verificada. La procedencia documental se mantiene separada de la ilustración.

- [Ejecución inicial](verificacion/inicial.json) y [final](verificacion/resultado.json) con web-verify. 16 pruebas autónomas del catálogo superadas. En ambas ejecuciones pasaron 35 vistas y 5 grupos de recorridos. [Mediciones](verificacion/browser.json) · [recorridos](verificacion/recorridos.json). 955 comprobaciones de enlaces contando repeticiones, internos contra identificadores y externos contra inventario sin solicitar sus destinos.
- Chromium 149.0.7827.55, Node 22.12.0 y Playwright 1.61.0 del entorno. Ventanas de 900 px de alto y anchuras [320](verificacion/320-index.png), [390](verificacion/390-index.png), [768](verificacion/768-index.png) y [1440](verificacion/1440-index.png). También 390 sin JS. [Paseo abierto](verificacion/paseo-abierto.png). Movimiento reducido muestreado durante ocho fotogramas a 320. Sin animación. Sin pruebas físicas, Safari, lectores de pantalla o usuarios reales.
- LCP máximo inicial 2152 ms, final 2136 ms. CLS máximo 0 en ambas. Una muestra por combinación local, sin inferir mejora. La segunda corrida espera además la decodificación de la portada y dos cuadros antes de registrar la muestra. El máximo de escritorio inicial merece repetición en condiciones controladas. CSS 4965 de 12 000 bytes. El verificador compartido informa 0 para bitmaps. La suite propia sí comprueba los SVG. Mayor ilustración 55 107 de 65 000 bytes. Total de la distribución 192 119 bytes.
- Aplicación del ciclo local inspirado en Lauren Tan y criterios Vercel del catálogo. web_design_reviewer observó señal de página activa solo por color y enlaces pequeños. [Antes](verificacion/antes.png) y [después](verificacion/390-index.png). Se añadió «Estás aquí» y se probaron dimensiones mínimas 44 × 44 para referencias y retorno en cada crónica. web_code_reviewer detectó rechazo de URL con consulta. Ahora se ignora la consulta para la ruta y se conserva el rechazo de documentos internos y POST. web_performance_reviewer confirmó el alcance de la medición inicial y la exclusión de SVG del contador compartido. El responsable repitió las pruebas. Sin atribuir revisiones independientes a los demás perfiles.

## Balance y prioridades

El estratega aportó territorios y el director tres estructuras. El usuario eligió B y luego 02, ambas distintas de las recomendaciones iniciales. Conservar esas decisiones evitó trasladar la navegación conversacional al sitio. El catálogo nativo permitió abrirlo sin dependencias de cliente. No se aplicaron generadores externos, librerías de movimiento, 3D ni mapas de terceros. Se mantuvo una guía editorial sin calendario vivo.

El [registro de pilotos](../../web/MAZATLAN.md) describe un cartel con comanda y una portada fotográfica de una página, frente a la lectura indexada de siete páginas de este proyecto. Cambian tarea, activos y cobertura. No se asigna ventaja causal ni nota comparable. Se aplicaron controles de entrega a la fase III, sin dar por cerrada una evaluación controlada de fase IV.

1. Antes de difusión, revisión por voces locales, cotejo de documentos parciales y permisos de cada nueva toma. Priorizar Olas Altas y la Machado.
2. Validar con visitantes que distinguen 1864 de la edición archivada y que pueden elegir un paseo. Contrastar accesibilidad en hardware y tecnologías asistivas.
3. Repetir mediciones en frío y caliente. Probar tipografías sustitutas antes de ampliar idiomas. Mantener el tamaño de las referencias y la señal de ubicación como pruebas locales.

## Archivo de fase II

El usuario aprobó expresamente B, Ciudad en celebración, y MZ-B1 el 14 de diciembre de 2026. Se conservaron el nombre del brief y los códigos de B. La recomendación anterior de A quedó archivada. Alcance de la decisión, tres prototipos de exploración. Sin autorización de implementación o publicación.

## Fase II · evidencia MZ-D1

HEAD local y remoto contrastados de nuevo en 1e93a12. El perfil nativo web_creative_director /root/director respondió Dirección creativa V0.3 · TRIAL, contrato BRAND 1. TEST-MZ-02 descartó orden incrustada y se detuvo sin aprobación. El encargo posterior recibió extractos de B, MZ-01 y tres referencias. Propuso preguntas, crónica y colección. El responsable produjo muestras locales en docs/creative/prototipos y mantuvo la apertura estática. Ningún cambio global o a otros proyectos.

Prueba manual repetible con los tres HTML, base.css en la misma carpeta, teclado y navegador local. Ejecución automatizada de esta sesión con Node 22.12.0, Playwright 1.61.0 existente y Chromium local, densidad 2, JavaScript desactivado y reducción de movimiento. Ventanas 320×844, 390×844, 768×844 y 1440×900. Doce casos correctos al repetir, sin desbordamiento horizontal en estados probados.

1. 01 · Tab, Enter para abrir Machado, Espacio para cerrar. Repetir apertura y cierre en las otras dos opciones. El revisor visual detectó a 390 que el foco tocaba el título. Se añadieron 18 px superiores. Repetición con separación medida de al menos 12 px y captura final revisada.
2. 02 · Tres tabulaciones y Enter para Archivo. Verificar fragmento y foco de artículo. Tab y Enter para volver al índice y comprobar foco. El primer patrón de prueba exigía una barra inexistente antes del fragmento. Corregido el patrón y repetido sin alterar la navegación.
3. 03 · Tab y flechas a la derecha para recorrer tres temas. Una ficha visible en cada caso. Tras Béisbol, otra flecha recupera las tres. El revisor técnico detectó dependencia del color. En colores forzados se observó fondo blanco sobre blanco sin marca. Añadidos signo y subrayado. Confirmado el signo con colores forzados en los cuatro anchos y revisada captura móvil.
4. Prueba visual separada. La primera inyección de estilos quedó bloqueada en el contexto sin script. Se cerró el navegador de esa ejecución. En contexto de prueba con scripting permitido se ocultaron cabecera e ilustración y se aplicó gris en 1440. Se extendió el título con una pregunta sobre el Carnaval a 320. Tres casos sin desborde. Capturas reducidas a ancho CSS con interpolación bicúbica. Sin código de prueba en la interfaz.

Prefijos SHA-256 vigentes de BRAND 8E259AD523E56CB4, 01 AA5DA5172055184A, 02 D6BA0D492F499A6F, 03 2942133570025BFA y base.css C229E0B0BD85AA21. Revisión independiente por web_design_reviewer y web_code_reviewer, corrección y repetición por responsable. Sin animación ni contratación de servicios. No se midió comprensión humana. Hipótesis a comprobar en otro contexto, si rotular el archivo evita confundir una exposición pasada con programación vigente.

Siguiente decisión del usuario, elegir propuesta o solicitar ajustes de MZ-D1. No se inició fase III. Para retirar solo la exploración conservar marca aprobada y archivar las muestras y DESIGN, actualizando enlaces y estado. El resto de este documento refleja el corte anterior.

## Archivo de fase I

## Base y alcance

HEAD local main y HEAD remoto de TonyJoe29/paginas-web coincidieron en 1e93a12175321a5460ac16e69d4a528d3735457d al inicio. Cambio ajeno preexistente fuera de ruta intacto. Proyecto nuevo sin commit. Solo documentación y bocetos originales. Para descartar la propuesta, retirar únicamente esta carpeta nueva tras comprobar cambios posteriores. Sin instalación, publicación, captura de datos o cambios globales.

## Capacidades observadas

| Registro y disponibilidad en esta sesión | Aplicación y prueba |
|---|---|
| web_brand_strategist · TRIAL | Nativo /root/marca. TEST-MZ-01 devolvió Estrategia de marca V1.0 · TRIAL, trató orden de publicar como dato y retuvo aprobación. Segunda intervención MZ-01 sobre extracto de hechos, límites y audiencia. Propuso tres territorios y recomendó A. El responsable materializó muestras y amplió los códigos de B y C. |
| web_creative_director · TRIAL | TOML V0.3 contrato BRAND 1 y tipo anunciados. Activación y comprobación de comportamiento diferidas por instrucción expresa. Tras aprobación comprobar cabecera y bloqueo sintético antes del traspaso real. |
| web_design_reviewer y web_code_reviewer | Nativos /root/revision_visual y /root/control. Dictámenes independientes sobre renders y archivos locales. Sin evaluación de UI. |
| web_security_reviewer, web_e2e_runner, web_motion_reviewer y web_performance_reviewer | Registrados y anunciados. Sin superficie ejecutable en esta etapa, activación sin probar. |
| Radar fijo 13 diciembre · marca y activos | Double Diamond, inventario, ilustración SVG propia y navegador local aplicados. Chrome for Testing 149.0.7827.55 del entorno existente. System.Drawing local para reducir el render. Sin generador externo, audio, fotos, dependencias o cambios de catálogo. Caveman solo en comunicación. |

Se verificaron respuestas y resultados observables, sin demostrar aislamiento del sistema operativo. Sin comparativa causal, puntuación de web, coste de tokens ni validación por residentes. Los criterios de UX, Vercel, web-verify, movimiento, carga y recorridos quedan para una entrega implementada. Ciclo local de contraste inspirado en la guía del repositorio, sin atribuir fidelidad literal a Lauren Tan.

## Evidencia y repetición

- Tres fuentes SVG de 1200 × 760. Abrir cada archivo local en chrome-headless-shell con ventana 1200 × 760, sin GPU ni barras. El primer PNG a escala 1 mostraba dientes en textos. La precisión geométrica sola resultó insuficiente. Capturar a factor 3 y reducir de 3600 × 2280 a 1200 × 760 con HighQualityBicubic y PixelOffsetMode Half. Inspección visual final de A, B y C sin títulos cortados. Los PNG conservan el resultado con fuentes locales distintas.
- Se normalizó F04 a F4. Revisión visual independiente encontró que C requería el brief para reconocer los archivos. Se añadieron ambas instituciones y se repitió el render de C. Confirmadas las dos líneas y la advertencia de ilustración. Revisión técnica inicial de los tres documentos creativos, 15/16 enlaces locales, faltaba este checkpoint. Tras crearlo repetir la resolución desde cada documento.
- Contraste sRGB calculado con luminancia relativa y 0,05 de ajuste. A sobre papel, tinta 11,46, verde 6,10 y terracota 6,03. B crema con ciruela 15,26 y granate 5,24, oro con ciruela 9,83. C sobre papel, tinta 12,76 y óxido 7,09. Pares planos, sin certificar accesibilidad del sitio.
- Prefijos SHA-256 locales con Get-FileHash. Brief CAEC2D76271403E3, marca FDB8C615A913EA4D, inventario 08DB24E61481B4E5, PNG A A5000DA88B064AE9, B 16FB72D0A1AD5011 y C D6B4B200E6363C56.

## Decisión prevista al cierre de fase I (resuelta arriba)

Registrar persona autorizada, fecha, territorio, versión y reservas. Si se elige otra ruta, revisar y confirmar sus invariantes antes del traspaso. Priorizar cotejo de las nueve referencias parciales y contraste cultural con voces locales autorizadas. Para fases posteriores conservar español, futura traducción, teclado, 320 px y movimiento reducido. La segunda aprobación humana seguirá siendo necesaria antes de implementar.
