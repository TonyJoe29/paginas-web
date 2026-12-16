**Entrega vigente** · [35 productos con 167 fotos oficiales](docs/creative/SELECCION.md). Se mantienen ocho fichas y se incorporan 27 sustituciones de demostración. Los informes anteriores documentan la selección histórica.

[Cierre de V4](docs/creative/CIERRE.md) · [Comparador privado](cierre.html) · [Cobertura de fotos](docs/creative/COTEJO-SKU.md)

# Sneakerwolf V4 · Página doble

Demo local de compra para cliente, sobre la versión 546ee1a. Abrir [la tienda](http://127.0.0.1:8175/) o [comparar V3 y V4](comparar.html).

En Windows, con Node.js y los medios locales presentes, haz doble clic en «Abrir Sneakerwolf.cmd» para iniciar el servidor y abrir el catálogo. Repite después de reiniciar el equipo.

Desde sneakerwolf-v4 con Node 22.12 y los medios locales presentes

```powershell
node build.mjs
node server.mjs
```

Usar el mismo puerto y navegador para conservar el perfil. El puerto 8175 separa los datos de los prototipos y de V3. La aplicación guarda bolsa, pedidos e inventario simulado en IndexedDB. Favoritos y preferencia de vista permanecen en localStorage. La entrega se conserva en la pestaña. Mi perfil permite reiniciar los datos con confirmación.

Desde catalogo-web ejecutar npm run verify -- sneakerwolf-v4 con Playwright local. Revisar [el informe](docs/creative/PROJECT_INTELLIGENCE_REPORT.md), [la evidencia](docs/validacion/entrega/resultado.json) y [las fotos vigentes](docs/creative/FABRICANTES.csv).

Los archivos de medios y capturas quedan excluidos de Git. Un clon necesita las copias locales autorizadas con las huellas del inventario y la firma original. No copiar la carpeta de fotos de V3. Para nuevas asociaciones se requiere coincidencia demostrable con el modelo, construcción y color. Actualizar sitio/fotos.js, el manifiesto y las expectativas de pruebas. No exponer el servidor ni publicar fotos o capturas sin autorización.
