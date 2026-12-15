# Sneakerwolf V2 · Tienda de demostración

[Inicio local](http://127.0.0.1:8172/) · [Probar el par 3D](http://127.0.0.1:8172/#par-0-0) · [Informe](docs/creative/PROJECT_INTELLIGENCE_REPORT.md) · [Evidencia](docs/validacion/resultado.json)

Solo cliente final. Catálogo de 21 productos con precios en MXN e inventario simulado. Las fichas de marcas son referencias fotográficas. Rotación local es una colección ficticia. Sin cuentas, formularios de datos personales, pagos, administración ni entregas. La identidad tipográfica y el material de campaña son propuestas para revisión local.

## Abrir

Con Node 22 desde esta carpeta, si el servidor aún no está activo, ejecutar en PowerShell

```powershell
node build.mjs
node server.mjs
```

Abrir el enlace de inicio. El servidor se limita a 127.0.0.1 y entrega archivos GET desde dist. Usar el origen HTTP para el visor y almacenamiento. Mantener puerto, navegador y perfil para conservar la demo. Detener la terminal del servidor con Ctrl+C. Un perfil aislado permite iniciar otra prueba sin afectar pedidos anteriores.

## Recorrido de ejemplo

1. En Buscar escribir Brisa y filtrar azul, 24 cm. Entre las variantes, 26 azul está agotada de inicio. Abrir la ficha, alternar vistas y entrar en Explorar en 3D. Arrastrar o usar flechas, suela, perfil y zoom. Volver con Escape.
2. Elegir 24 y agregar a la bolsa. Continuar con Chamarra Cancha en CH. La combinación de una unidad por pieza suma $3,840 MXN. Cambiar cantidades, revisar y confirmar la simulación.
3. Consultar Mis pedidos de prueba desde el pie. Si otra pestaña confirma primero, revisar la bolsa actualizada. No se solicita nombre, teléfono ni información bancaria.

## Implementación y mantenimiento

- sitio/productos.js define referencias, variantes, tallas e importes en centavos. Los identificadores existentes se conservan al añadir productos. Para cambios incompatibles preparar migración de IndexedDB antes de cambiar SKU, orden o precios.
- sitio/compras.js controla la base local sneakerwolf-v2. Revalida revisión, cantidad, precio y stock en una transacción de escritura. Un identificador confirmado devuelve el mismo pedido. La aplicación no protege datos frente a manipulación del propio navegador.
- sitio/tienda.js y tienda.css controlan las vistas. sitio/visor.js carga WebGL 2 solo a petición. La compra funciona con las imágenes estáticas si falla WebGL. Con JavaScript desactivado quedan enlaces de consulta.
- [Activos](docs/creative/RECURSOS.md). La distribución ya incluye WebP y geometría. Para regenerarlos con PLAYWRIGHT_PATH apuntando al módulo existente, ejecutar node preparar.cjs, node build.mjs, iniciar el servidor y en otra terminal de esta carpeta ejecutar node renders.cjs y node build.mjs. No se requieren instalaciones.
- Desde catalogo-web ejecutar `npm run verify -- sneakerwolf-v2`. El verificador crea una copia temporal y un servidor aislado. Los scripts comprobar.cjs y laminas.cjs son históricos de prototipos. Las capturas y métricas vigentes se encuentran en docs/validacion.
- Reversión local mediante parada del servidor y regreso al índice prototipos/index.html para revisión. V1 y el portafolio se conservan independientes. Antes de sustituir una entrega, generar dist en un directorio limpio para evitar archivos obsoletos. No borrar almacenamiento de usuario sin permiso.

