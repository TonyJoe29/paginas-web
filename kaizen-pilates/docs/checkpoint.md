# Kaizen Pilates · cierre local · 13 diciembre 2026

[Especificación, fuentes y activos](../README.md) · [Comparación transversal](../../web/MAZATLAN.md)

## Prueba reproducible

Desde la raíz Git, en una copia de trabajo desechable con Playwright instalado o PLAYWRIGHT_PATH dirigido al módulo. La ejecución escribe evidencia en docs/despues. Para reproducir la referencia usar exclusivamente la versión 6bee715 en una copia aparte y cambiar despues por antes.

```sh
node web/estatico.mjs kaizen-pilates despues
```

| Versión | Capturas | Bytes de archivos servibles | LCP ms a 1440 / 768 / 390 / 320 | CLS máx. | Vistas / grupos / destinos |
|---|---|---:|---|---:|---|
| [Inicial](antes/resultado.json) | [1440](antes/1440.jpg) · [390](antes/390.jpg) | 116091 | 184 / 132 / 112 / 124 | 0 | 5 / 8 / 50 |
| [Revisada](despues/resultado.json) | [1440](despues/1440.jpg) · [390](despues/390.jpg) | 116182 | 188 / 144 / 108 / 116 | 0 | 5 / 9 / 50 |

Se comprobaron navegación a estudio y visita, las dos preguntas con Enter y espacio, Instagram, teléfono y Maps. La versión revisada prueba además el acceso a primera clase y el orden de confirmación. En ambas versiones se comprobó la presencia de destinos externos sin abrirlos. En la revisión, cero animaciones activas en 48 y 50 fotogramas a 390 y 320 con reducción. Contraste calculado por luminancia relativa en colores sólidos 8,86:1 oliva sobre lino. Sin lectura asistida o medición exhaustiva sobre fotos.

## Evaluación y retrospectiva

- Funcionó la jerarquía centrada y la diferenciación respecto a las demos anteriores según la revisión independiente.
- Falló la precisión de «Explorar». El título destacaba una sede disputada y Maps aparecía antes del teléfono. El enlace de regreso medía menos de 24 px en dos vistas.
- Se cambió el acceso a «Primera clase», se sustituyó el encabezado por «Cómo llegar», se priorizó la llamada y se amplió el enlace. Cero elementos por debajo de 24 px de alto en las cinco vistas revisadas.
- Decisión propia del estudio, conservar una referencia de Waze explícitamente atribuida. Pendiente confirmar sede, canal y modalidades vigentes.
- Lección candidata, ante domicilios contradictorios evaluar el orden de las acciones además de la exactitud de los textos.

Aplicación parcial de la [rúbrica y condiciones](../../web/MAZATLAN.md). La comprobación comercial de acceso directo a la tarea de identificar cómo consultar una primera clase pasa de incumplida a cumplida por revisión de la interfaz. No se midió la respuesta de clientes. Cierre para portafolio local. El responsable del catálogo puede revertir el diseño consultando 6bee715. Mantener fuera de publicación oficial.
