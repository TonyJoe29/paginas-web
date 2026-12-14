# Mazatlán · Informe final comparativo

**14 de diciembre de 2026 · Fase IV · Demo local verificada**  
[Experiencia](../../dist/index.html) · [Diseño aprobado 02](../creative/DESIGN.md) · [Marca B](../creative/BRAND.md) · [Encargo y fuentes](../creative/CLIENT_BRIEF.md) · [Reproducción](../../README.md)

**Resultado.** La guía conserva el paseo elegido al regresar desde una parada. Se corrigió el desbordamiento de las siete páginas con texto ampliado y se separó la información histórica del acceso a los organizadores. Se mantiene el alcance local, independiente y sin publicación. No se midieron decisiones de visitantes ni conversión real.

## 1. Comparación directa

La base de fase IV coincide con la huella final de [fase III](../verificacion/resultado.json). Se reconstruyeron ambas versiones desde entradas declaradas en copias temporales. Misma revisión Git del catálogo 1e93a12. Los archivos del proyecto siguen sin commit, por lo que las huellas completas de los informes son la referencia reproducible.

| Indicador | [Base](base.json) · e8d9b36a | [Final](final.json) · e3290a63 | Lectura |
|---|---:|---:|---|
| Paseo conservado al volver desde la primera parada | 0/12 | 12/12 | Tres paseos × cuatro anchos, sin JS |
| Páginas sin desbordamiento a 320 px con texto raíz al 200 % | 0/7 | 7/7 | Antes 362 px, después 320 px |
| Vistas válidas del adaptador | 35/35 | 35/35 | Siete páginas × cinco condiciones |
| Grupos de recorridos | 5/5 | 5/5 | La segunda suite exige más comprobaciones |
| Comprobaciones de enlaces | 955 | 1000 | Incluyen repeticiones y validación de destinos permitidos |
| LCP máximo local | 2268 ms | 1960 ms | Portada en 1440 en ambas ejecuciones |
| Mediana de LCP | 52 ms | 50 ms | 28 vistas con JS por versión |
| CLS máximo | 0 | 0 | Presupuesto 0,1 |
| CSS | 4965 B | 5487 B | Presupuesto 12 000 B |
| Distribución | 192 119 B | 195 878 B | 13 archivos, aumento de 3759 B |

**Rendimiento.** La portada registró 164 → 160 ms en tableta, 152 → 172 ms en 390 y 176 → 156 ms en 320. Cumple el límite de 2500 ms. El primer registro de escritorio sigue siendo el más lento. Una medición por condición, sin caché, red local y ejecución secuencial. La variación no demuestra una aceleración sostenida. Sin medición de campo, INP, caché caliente o dispositivos físicos. El campo de imagen del adaptador no cuenta SVG. Las cinco ilustraciones se decodificaron y revisaron por separado, máximo 55 107 B frente a 65 000 B.

[Datos de base](base-browser.json) · [Recorridos de base](base-recorridos.json) · [Datos finales](browser.json) · [Recorridos finales](recorridos.json)

## 2. Hallazgos, correcciones y regresión

### Alta · Al volver desaparecía la selección

Abrir Paseos, escoger una propuesta, consultar su primera parada y pulsar Atrás. El desplegable recuperaba la página sin la selección. La prueba anterior se detenía en la URL de la crónica. Ahora cada paseo utiliza un fragmento local estable y un bloque enfocable. El nombre se repite sobre la lista para que siga visible si la cabecera sale del encuadre. Cerrar devuelve el foco al enlace de origen. Solo un paseo permanece activo a la vez. Se puede compartir el fragmento sin guardar información del visitante.

[Prueba pareada de 24 observaciones](comparacion.json) · [Antes, tercera parada](antes-volver.png) · [Después, tercera parada](despues-volver.png) · [Primera propuesta sin JS](paseo-abierto.png)

Prueba adicional desde disco con movimiento reducido. Tras volver del acuario, el foco quedó en paseo-3. Se cerró y reabrió por teclado tres veces en cada ancho, sin esperas artificiales ni animaciones activas al final. [Registro de continuidad](continuidad.json).

### Alta · Texto ampliado fuera de pantalla

En 320 × 760, al fijar el tamaño raíz en 200 %, el menú necesitaba 362 px. Se permitió repartir enlaces en líneas y partir palabras extensas. La prueba automática verifica las siete páginas. Es ampliación tipográfica simulada, distinta del zoom de navegador y del lector de pantalla.

[Antes](antes-texto.png) · [Después](despues-texto.png) · [320](320-index.png) · [390](390-index.png) · [768](768-index.png) · [1440](1440-index.png)

### Media · Historia y planificación se confundían

En Fuentes, el acceso «Carnaval» del bloque de planificación llevaba a su historia. Ahora hay enlaces independientes al [organizador del Carnaval](https://carnavalmazatlan.com/), al [calendario de Venados](https://www.venados.com/calendarios/) y al [Gran Acuario](https://granacuario.com/). Se mantiene la referencia histórica F25. El portal del Carnaval mostró una opción de calendario, pero la cartelera interna requirió verificación de acceso. No se certifican nuevas fechas. [Pantalla corregida](390-fuentes.png).

### Cobertura de teclado y recuperación

Se verifica foco del salto al contenido, secuencia real con Tab y Enter hasta el retorno del primer capítulo, visibilidad completa de encabezados desde el índice, estado del paseo tras Atrás y devolución del foco al cerrarlo. También se prueba la vuelta desde fuentes a la crónica. El resto de los capítulos se recorre con foco programático y activación por teclado. No se afirma cobertura secuencial de cada enlace.

## 3. Evaluación editorial y técnica

| Criterio | Juicio sustentado y límite |
|---|---|
| Coherencia y diferenciación | La portada conserva el titular condensado, índice, bahía y margen de fechas de 02. Las cinco crónicas comparten estructura editorial. Las ilustraciones y los temas cambian. La cronología distingue hecho, memoria y edición. No hay estudio de reconocimiento de marca. |
| Cultura y exactitud | Se mantienen referencias vinculadas a 19 capítulos. Se distingue municipio de ciudad en El Recodo, trabajo pesquero de ocio y partido pasado de programación. Los paseos son propuestas editoriales. No se afirma validación comunitaria. F3 y F20 conservan cotejo parcial. |
| Utilidad y navegación | Tres paseos y nueve paradas, elección recuperable y fuente de consulta. Quedan por validar tiempos de traslado, accesibilidad física y comprensión con residentes y visitantes. |
| Jerarquía e interacción | Aviso no oficial, títulos, enlaces, foco, estados de selección y retorno. Los márgenes laterales ceden espacio al relato en vistas estrechas. No hay formularios, reproducción automática, arrastre ni acciones destructivas. |
| Procedencia | [Inventario](../creative/ACTIVOS.md) con 23 referencias públicas en la demo. SVG propios, sin fotografías, música, logotipos ni fuentes de terceros distribuidos. Permisos de futuras tomas pendientes. |
| Entrega y privacidad | Servidor restringido a GET local y archivos permitidos. Rechazo de POST y documentos internos. Sin analítica o almacenamiento. Las citas requieren activación voluntaria. El ZIP del proyecto conserva documentación interna. Solo el ZIP demo contiene exclusivamente la distribución. |

### Agentes y herramientas

Las seis especialidades se ejecutaron en fase IV con encargos separados. La revisión fue local y no ciega. La responsabilidad de integrar y decidir permaneció en el agente principal.

| Perfil | Intervención comprobable |
|---|---|
| web_design_reviewer | Identificó la confusión de F25 y pidió comprobar Atrás. |
| web_code_reviewer | Detectó pruebas que comprobaban URL sin validar foco y geometría. |
| web_security_reviewer | Contrastó servidor, rechazo de accesos y separación de los dos ZIP. |
| web_e2e_runner | Ejecutó web-verify una vez sobre la versión final, con identificación de ejecución y evidencia. |
| web_motion_reviewer | Revisó continuidad y señaló la necesidad de probar foco al volver y cierre rápido por teclado. El responsable añadió el ensayo complementario. |
| web_performance_reviewer | Comparó los dos registros, sus medianas, los máximos y el aumento observado en móvil. |

Estrategia V1.0 y Dirección V0.3 se aplicaron en fases I y II. La decisión humana eligió B y 02, distintas de las recomendaciones originales. No se reactivaron para cambiar los fundamentos. HTML, CSS, SVG y fragmentos nativos resuelven lectura e historial sin JavaScript de cliente. Node 22.12.0, Playwright 1.61.0 y Chromium 149.0.7827.55 se utilizaron para generar y verificar. Sin nuevas instalaciones, publicación ni cambios globales.

Aplicación de [Web Design Guidelines según la selección local](../../../web/README.md#revisión-de-diseño-con-vercel) de Vercel 1.1.0. Se contrastó semántica, orden, foco, medios, destinos y tamaño de texto. Se siguió el [ciclo local inspirado en Lauren Tan](../../../web/creative-director/WORKFLOW.md#ciclo-creativo-acotado), desde hipótesis y evidencia barata hasta inspección de uso real, revisión, corrección y repetición. La secuencia pertenece al taller. La cobertura es parcial respecto de las guías completas. No equivale a certificación WCAG.

## 4. Comparación con pilotos anteriores

Datos de [la ronda histórica del catálogo](../../../web/MAZATLAN.md). Los proyectos comparten entorno de trabajo, pero difieren en contenido, complejidad, fecha, protocolo y cobertura. Se conserva la comparación descriptiva sin calificación global ni atribución causal.

| Piloto | Organización | Vistas | LCP máximo local | CLS máximo |
|---|---|---:|---:|---:|
| VÉRTICE | Carrusel y miniaturas | 40 | 724 ms | 0 |
| ESTRATO | Escenas editoriales interactivas | 4 | 352 ms | 0 |
| Tacos | Cartel y comanda | 5 | 212 ms | 0 |
| Kaizen | Cabecera y fotografía en arco | 5 | 188 ms | 0 |
| Mazatlán IV | Crónicas, índice y paseos recuperables | 35 | 1960 ms | 0 |

Mazatlán registró el mayor máximo local de la tabla. Investigar la primera carga de escritorio tiene prioridad sobre añadir efectos. El resultado más sólido de esta ronda es la recuperación del paseo en casos pareados. Las pruebas autónomas del catálogo pasaron 16/16. La orden npm run evals comprobó únicamente la integridad de una ronda histórica. No aporta una nota a este piloto.

## 5. Prioridades

1. **Antes de considerar publicación.** Revisar con residentes y responsables culturales la lectura de los oficios, fuentes parciales y representación de barrios. Confirmar cartelera por edición y permisos de cada toma real.
2. **Siguiente prueba de uso.** Pedir a turistas que elijan un paseo, consulten una fuente y vuelvan sin ayuda. Registrar confusión entre 1864 y Carnaval 2026. Incluir lector de pantalla, Safari, Android y zoom de navegador.
3. **Rendimiento.** Repetir arranques fríos y calientes alternando el orden de las rutas. Identificar el elemento LCP antes de optimizar. Repetir el ensayo de retorno en otra categoría antes de proponerlo como regla del catálogo.

**Cierre.** Apta para demostración local dentro de las condiciones probadas. La publicación, aprobación institucional y validación con público quedan fuera de esta entrega.
