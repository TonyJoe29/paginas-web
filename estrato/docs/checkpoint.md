# Cierre local · 12 diciembre 2026

Inicio limpio 5cb36bd igual al remoto, sin estrato. Cambios limitados al nuevo directorio. Sin publicación, cambios globales ni intervención del usuario durante la implementación. Sin registro comparable de intervenciones humanas de VÉRTICE. No se midieron coste, tokens, energía ni horas de producción. Método único del catálogo.

## Comparación de portadas

Mismo Chromium 149.0.7827.55, servidor local, DPR 1, sin limitar red ni CPU. Valores con JS. [Base](base.md) y [medición final](evidencia/browser.json).

| Ventana | VÉRTICE LCP ms / bytes | ESTRATO LCP ms / bytes | CLS ambos |
|---|---:|---:|---:|
|1440 × 900|236 / 673614|204 / 333008|0|
|768 × 1024|152 / 448794|216 / 761074|0|
|390 × 844 reducido|172 / 448794|172 / 333008|0|

Carga inicial, sin incluir la exploración completa ni el PDF. A 768 el incremento de 428066 B respecto a 390 en ESTRATO coincide con la imagen de patio más cabeceras. Revisar carga diferida antes de producción. Una muestra por ventana y revisión, con variación visible entre pasadas. La anterior dio 304 ms de máximo. Duración de las suites 50,54 s y 28,86 s respectivamente con alcances diferentes. Sin inferencia causal sobre el taller.

VÉRTICE reparte seis proyectos entre diez rutas y permite recorrer miniaturas, proceso y trazo. ESTRATO concentra tres casos en una página, con portada de gran formato, secuencia temporal, maqueta manipulable, archivo de dibujos y lectura ambiental por puntos. La portada conserva contacto visible y sacrifica densidad de navegación en favor de la escena. La transición se puede interrumpir. VÉRTICE y ESTRATO conservaron movimiento reducido durante 266 y 331 fotogramas muestreados respectivamente. Sin puntuación estética ciega ni prueba de fluidez en hardware. Se documentó por activo la procedencia de ESTRATO sin reauditar licencias de VÉRTICE.

VÉRTICE pasó 40 vistas y 30 comprobaciones adicionales. ESTRATO pasó 4 vistas, 21 comprobaciones y 44 destinos con repeticiones. Los enlaces externos se cotejan con la lista permitida sin navegarlos en las pruebas. [Resultado](evidencia/resultado.json) y [recorridos](evidencia/recorridos.json). Sin auditoría WCAG, lector de pantalla, Safari ni dispositivo físico.

## Correcciones

1. Ejecución 6640b658 bloqueada. El pseudoelemento de progreso animaba 450 ms con reducción. Extender la regla a ambos pseudoelementos eliminó la actividad en la siguiente pasada.
2. Ejecución 1ad471ac bloqueada por el nuevo enlace de Debate en las cuatro vistas. Contrastar inventario y admitir solo la dirección exacta.
3. El revisor de movimiento reprodujo una animación residual al cambiar la preferencia en plena transición. Cancelar la escena al recibir el evento y antes de cada cambio. Regresión de escritorio a los 180 ms con verificación tras 100 ms. Ejecución 708844ac superada.
4. Revisión de diseño a 390 px detectó el aviso de IA en cinco líneas. Separar controles y pie, aumentar la letra. Captura final en una línea y suite completa 4e54205a superada.

Tres defectos de interfaz y un ajuste de verificación. VÉRTICE documentó cinco cambios de integración en su checkpoint, de otra naturaleza. Validaciones complementarias en Chromium local de las tres anclas a 320 px y teclado Inicio/Fin en maqueta (0 y 25 capas). Las seis imágenes privadas decodificaron a 2400 px de ancho desde archivo local. La revisión de seguridad obtuvo 404 para fuentes privadas y POST, 200 posterior y cero envíos o almacenamiento. La carpeta privada carece de autenticación. Preferir abrir directamente el HTML en equipo de confianza.

## Recursos aplicados

Caveman, PDF, ImageGen, web-verify y verificación antes del cierre. Tres agentes de implementación para adaptador, archivo y fuentes. Tres revisores ECC independientes de seguridad, movimiento y diseño. Código, rendimiento y recorridos cubiertos con inspección y pruebas locales sin otros revisores independientes. [Taller](taller.md). La evaluación histórica comprobada no constituye una nueva ronda de agentes. Pendiente autorización comercial y de publicación.
