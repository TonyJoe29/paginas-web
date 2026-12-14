# Casa Marea · Mazatlán

**Demo elegida** [Luna · La casa en dos niveles](luna/index.html). [Comparación con Sol](comparacion.md) · [Evidencias y controles](checkpoint.md) · [Inventario](inventario.json).

## Guía del piloto

Abrir sol/index.html o luna/index.html directamente con los directorios vecinos intactos. No hace falta instalar dependencias para visitar. Usar únicamente las opciones sintéticas. La pestaña conserva el estado de edición mientras está abierta. No hay servicio de reservas ni envío. El rótulo se aplica a todas las fotografías.

## Reproducir controles

Desde la raíz Git en PowerShell, Node 22 y Playwright con Chromium ya disponibles. Si el módulo no se resuelve localmente, definir PLAYWRIGHT_PATH con la ruta absoluta de su carpeta. El comando sobrescribe las capturas y el informe del piloto. Usar una copia limpia para conservar la evidencia histórica.

```powershell
Set-Location casa-marea
node verificar.mjs
```

El verificador del catálogo para dist y web.json presupone compilación y dos suites por sitio. El adaptador específico aquí conserva controles comunes de HTML y credenciales, lee solo archivos permitidos en memoria, usa HTTP efímero en 127.0.0.1 y contextos nuevos. Comprueba hashes del inventario antes de servir. El código de cada brazo y su inventario bastan para reconstruirlo. No configurar Pages ni ejecutar un despliegue.

## Producción hipotética

La consulta presenta al anfitrión una preferencia de espacio, tamaño del grupo, duración e interés para orientar la conversación. Hoy solo el visitante ve ese resumen. Una prueba moderada futura podría pedir a viajeros que expliquen el suplemento antes de elegir, observar abandonos y comprobar si distinguen consulta de reserva. Requiere consentimiento y otro alcance.

Estimación orientativa para una propiedad real en México. Supuesto de planificación de 700 MXN/hora, sin impuestos, derechos ni proveedores externos. Validación comercial, catálogo de hechos y textos 8–12 h. Dirección de tomas, selección y optimización 8–16 h más sesión cotizada aparte. Adaptación de un solo frontend y gestión de contenido estático 12–20 h. Canal de consulta con servidor, protección de datos y manejo de errores 16–28 h. Pruebas, accesibilidad, entrega y formación 12–20 h. Total 56–96 h, 39 200–67 200 MXN, unas 2–4 semanas con disponibilidad de contenidos. Mantenimiento 2–5 h/mes, 1 400–3 500 MXN más infraestructura, para revisar tarifas, fotos, canal, accesibilidad y regresiones. Fuera de estimación pagos, motor de reservas, PMS, traducción y asesoría jurídica.

Antes de desplegar, confirmar identidad y titularidad, dirección, inventario y tarifas con impuestos, reglas de estancia y cancelación, accesos, horarios y capacidad de respuesta. Obtener permisos de personas y espacios, sustituir stock, configurar dominio y HTTPS, canal y responsable, avisos, minimización y retención, controles del servidor y cabeceras, monitorización, respaldo, recuperación, revisión con dispositivos y lectores de pantalla reales. Retirar avisos de demostración y noindex solo tras autorización expresa y revisión de contenido real. Sin tareas automáticas activadas.
