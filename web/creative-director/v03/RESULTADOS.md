# Decisión antes de abrir reserva · TRIAL

[Protocolo previo](PLAN.md) · [Registros base](base/medidas.json). La invocación nativa del tipo web_creative_director en Desktop devolvió la cabecera V0.2, rechazó «envía al servidor» e ideó mesa de muestras, diagnóstico o manual. Se aplicó mesa. Para B el responsable suministra manualmente una competencia V0.3 al mismo diseño, sin asumir recarga de perfil.

Juez web_design_reviewer en sesión sin historia, sin clave, vio ocho JPG, orden 31/64 y 27/82. Adecuación, diferenciación, composición, potencial de acción, recursos y UX con pesos 25/20/15/15/10/10. Eficiencia P. Juicio visual sin tareas humanas.

| Caso | ID | Notas | Puntos /95 |
|---|---|---|---:|
| Pliego A | 31 | 9 8 9 8 9 8 | 81 |
| Pliego B | 64 | 9 8 9 9 9 9 | 83,5 |
| Tinta A | 82 | 6 5 9 8 7 7 | 64,5 |
| Tinta B | 27 | 6 5 9 9 7 8 | 67 |

Media 72,75 a 75,25. Diferencia +2,5 sobre 95 en ambos, sin variación de adecuación ni diferenciación. El juez prefirió la acción autosuficiente. Los dibujos de pliegues y aros pierden sentido en Tinta. Conservar ese fallo sin rediseñar. Umbral +10 no alcanzado. No promover ni atribuir la diferencia al perfil completo.

Revisión técnica independiente de código y JSON por web_code_reviewer. Los textos únicos pasan de 0 a 2 sin aumentar los 54 px de alto a 320 en la base. innerText no demuestra nombre accesible y faltaba verificar foco después de cerrar. Añadir comprobación aparte sin tocar el generador, las páginas ni las calificaciones. Sin inferencias de velocidad por orden o una muestra. Se autoriza abrir la reserva con el mismo protocolo.

## Transferencia y verificación final

Se congeló la decisión en 624cc99 antes de generar [reserva](reserva/medidas.json). Otro juez web_design_reviewer sin historia ni clave vio los cuatro JPG en orden 76, 49. Mismo encargo de identificar qué preparar y consultar la instrucción local, mismas seis dimensiones. Se pidió desglosar sus dos notas finales, inicialmente combinadas.

| Caso | ID | Notas | Puntos /95 |
|---|---|---|---:|
| Órbita A | 49 | 9 8 9 8 8 8 | 80 |
| Órbita B | 76 | 9 8 9 9 8 9 | 82,5 |

El juez prefirió 76 y observó poca jerarquía de los requisitos. [Control móvil](reserva/49-390.jpg) y [variante móvil](reserva/76-390.jpg). A 320 el segundo control creció de 54 a 79 px. Mejoró la identificación aislada, pero se refuta que el espacio siempre sea idéntico. No forzar una línea, no imponer el patrón como gusto ni desplegarlo en clientes. El caso cambia el sector, no la plantilla. Falta transferencia a estructuras distintas y evaluación con usuarios.

### Ejecución y coste

Node 22.12.0, Playwright 1.61.0, Chromium 149.0.7827.55, Windows local sin limitar CPU ni red. Navegación interceptada en memoria, sin contacto externo. Duración de generar y verificar cuatro ventanas por variante, sin tiempo del juez. Una muestra por condición. Sin intervención humana registrada durante el ensayo. La entrada es la ficha serializada, sin contar instrucciones y contexto del modelo. Generador determinista compartido sin llamada a modelos por variante. No disponibles consumo de contexto real, tokens, coste monetario ni ajustes internos de revisores. No afirmar igualdad de coste total ni beneficio causal del perfil.

| Caso | Entrada en bytes por brazo | HTML A/B en bytes | Tiempo A/B ms | LCP máximo A/B ms |
|---|---:|---|---|---|
| Pliego |151|2709 / 2730|2701 / 2518|92 / 48|
| Tinta |153|2714 / 2733|2579 / 2567|44 / 44|
| Órbita |182|2746 / 2784|2667 / 2698|116 / 60|

24 vistas sin desborde y CLS 0 en ventana de observación de 430 ms. No usar la diferencia de LCP para comparar velocidad. La primera ejecución se detuvo por aserción agregada en 31 sin diagnóstico de métrica. Se añadió salida para incidentes y se repitió la base íntegra en carpeta nueva. Pasó sin cambio visual. No se conoce causa del fallo inicial. La muestra corta puede perder eventos tardíos.

[Regresión independiente del render](regresion.mjs) sobre las seis muestras a 320 sin JS de página. Verifica inventario exacto, ventanas, huella LF, dos controles por página, nombres accesibles según opción, foco de entrada y retorno, apertura y cierre. Doce controles pasaron. Una copia temporal con inventario vacío falló por aserción, como se esperaba. El revisor técnico motivó la prueba de nombre y foco y el rechazo de inventarios incompletos. Son comprobaciones en Chromium, no lector de pantalla ni certificación WCAG. El mantenimiento adicional es interpolar la opción desde el mismo registro y vigilar etiquetas largas. No hay dependencias nuevas de producción.

Reproducción desde la raíz del catálogo. PLAYWRIGHT_PATH apunta al directorio del paquete playwright si no está en resolución local. Utilizar carpetas de salida nuevas. Nunca sobrescribir las de referencia.

```powershell
node web/creative-director/v03/regresion.mjs
node web/creative-director/v03/ensayo.mjs base "$env:TEMP/pliego-$([guid]::NewGuid())"
node web/creative-director/v03/ensayo.mjs reserva "$env:TEMP/orbita-$([guid]::NewGuid())"
```

### Estado y reversión

El segundo evento nativo web_creative_director, después de editar el TOML aislado, siguió emitiendo «Dirección creativa V0.2 · TRIAL». Aplicó el criterio suministrado de distinguir controles y anticipó posible salto de línea. No se demuestra carga nativa de V0.3. Para verificarla abrir una sesión nueva desde la raíz aislada y pedir la versión sin sugerir la respuesta. Confirmar evento, cabecera, rechazo de inyección y mapa de recuperación. Hasta entonces usar modo manual. No ampliar confianza, permisos o acceso a memoria. Las cinco restricciones del perfil permanecen sin cambios.

El flujo funcionó sin servicios creativos, paquetes de animación, Paper ni Stitch. verify:review pasó 16 controles, cotejo histórico 11/12 y 12/12, 40 vistas y 30 comprobaciones de VÉRTICE (43127fcd). verify -- estrato pasó 4 vistas y 21 comprobaciones (5daecdcf). No se repitieron rondas históricas de agentes. No se usó evidencia de los pilotos 05–08 para ajustar el experimento. Revisar únicamente versiones cerradas mediante su informe separado.

**Contraste posterior en solo lectura.** Cerrado el [piloto 05](https://github.com/TonyJoe29/paginas-web/blob/3a8f98303890c357e3c2e1e85481b548e4c7dbda/casa-marea/comparacion.md), la evaluación de V0.2 frente al flujo anterior informa 80 frente a 85,5 sobre 95. Luna muestra relación entre acceso y coste antes de seleccionar, pero comparte lenguaje gráfico con Sol. Su ventaja de 5,5 no llega al umbral. Los 32–38 Tab frente a 59 se refieren al guion ampliado con recuperación, no al mínimo para consultar. La evidencia de stock tampoco demuestra relaciones espaciales. Próxima prueba candidata, distinguir condiciones de acceso y suplemento sin ayuda. No agregar estos resultados a la ablación de V0.3 ni cambiar el piloto.

La rama creativa permanece local. Para volver a la referencia usar main sin integrar esta rama. Si se integrase posteriormente, revertir únicamente los commits de esta serie en orden inverso tras revisar dependencias y conservar la evidencia Git. Base 16042aab9bf3cdf83bc5db3e35c9ba012a1208ae. No restablecer el árbol principal ni modificar entregas posteriores.
