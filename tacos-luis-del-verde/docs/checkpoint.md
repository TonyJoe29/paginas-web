# Tacos Luis Del Verde · cierre local · 13 diciembre 2026

[Especificación, fuentes y activos](../README.md) · [Comparación transversal](../../web/MAZATLAN.md)

## Prueba reproducible

Desde la raíz Git, en una copia de trabajo desechable con Playwright instalado o PLAYWRIGHT_PATH dirigido al módulo. La ejecución escribe evidencia en docs/despues. Para reproducir la referencia usar exclusivamente la versión 6bee715 en una copia aparte y cambiar despues por antes.

```sh
node web/estatico.mjs tacos-luis-del-verde despues
```

| Versión | Capturas | Bytes de archivos servibles | LCP ms a 1440 / 768 / 390 / 320 | CLS máx. | Vistas / grupos / destinos |
|---|---|---:|---|---:|---|
| [Inicial](antes/resultado.json) | [1440](antes/1440.jpg) · [390](antes/390.jpg) | 321795 | 228 / 172 / 184 / 172 | 0 | 5 / 8 / 50 |
| [Revisada](despues/resultado.json) | [1440](despues/1440.jpg) · [390](despues/390.jpg) | 322042 | 212 / 196 / 172 / 168 | 0 | 5 / 9 / 50 |

Se comprobaron accesos a carta de cinco referencias, horario, ubicación, apertura y cierre de la respuesta, Maps y teléfono. La versión revisada prueba además el botón de menú. En ambas versiones se comprobó la presencia de destinos externos sin abrirlos. En la revisión, cero animaciones activas en 31 y 30 fotogramas a 390 y 320 con reducción. Contraste calculado por luminancia relativa en colores sólidos 15,37:1 crema y 11,39:1 amarillo sobre carbón. Sin lectura asistida o medición exhaustiva sobre fotos.

## Evaluación y retrospectiva

- Funcionó la combinación de rótulo, carta y accesos directos según revisión independiente.
- El aviso aparecía después de la foto. La altura del teléfono era inferior a 24 px en cinco vistas y la del regreso en dos. El ancla inicial apuntaba al contenido, dejando fuera la navegación.
- Se adelantó el aviso y se ampliaron los enlaces. El primer ajuste del ancla a la cabecera dejó el aviso encima. La prueba de regreso al origen falló. Mover el destino al cuerpo permitió pasarla. Cero elementos por debajo de 24 px de alto en las cinco vistas revisadas.
- Decisión local, mostrar ambas horas de apertura. Pendiente confirmar la carta y el horario actual con una fuente primaria.
- Lección candidata, medir la posición final del regreso y la altura de las acciones junto con la existencia de los destinos.

Aplicación parcial de la [rúbrica y condiciones](../../web/MAZATLAN.md). La comprobación comercial de acceso directo a la tarea de saber que la guía es independiente antes del primer contacto pasa de incumplida a cumplida por revisión de la interfaz. No se midió la respuesta de clientes. Cierre para portafolio local. El responsable del catálogo puede revertir el diseño consultando 6bee715. Mantener fuera de publicación oficial.
