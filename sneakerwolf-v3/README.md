# Sneakerwolf V3

Demo privada para cliente. Desde este directorio, con Node 22.12 local, ejecutar en orden

```powershell
node build.mjs
node server.mjs
```

Abrir [la tienda](http://127.0.0.1:8173/). Mantener el mismo puerto y perfil de navegador para conservar la bolsa, las existencias y los pedidos en IndexedDB. Un perfil nuevo permite probar desde cero. Sin formularios de datos personales ni pasarela real. Para validar, ejecutar en la raíz del catálogo `npm run verify -- sneakerwolf-v3` con Playwright ya disponible en caché.

## Fotografías y ampliación

Las fotos y capturas quedan fuera de Git por alcance de permisos. La copia local contiene los archivos necesarios. Para reconstruir desde un clon se necesitan los originales autorizados. Verificar SHA-256 contra [ACTIVOS.csv](docs/creative/ACTIVOS.csv) antes de copiar en sitio/medios. Correspondencia en orden L → perfil.jpg, P1 → y.jpg, P2 → j.jpg, P3 → v.jpg, M → m.jpg.

Para restaurar las 60 imágenes restantes consultar [ACTIVOS-F3.csv](docs/creative/ACTIVOS-F3.csv). Copiar cada archivo desde originales a sitio/medios con el nombre de destino y comprobar su SHA-256. [Inventario de las 52 publicaciones](docs/creative/PUBLICACIONES.csv). No publicar estos materiales.

Para añadir productos usar identificadores estables de letras minúsculas en sitio/catalogo.js. Conservar las variantes anteriores. El precio cero reserva la ficha para archivo. Las vistas adicionales usan el identificador con sufijo numérico desde 1. Registrar fuente y permiso, revisar categorías y tallas y actualizar pruebas de cobertura antes de verificar.

[Informe](docs/creative/PROJECT_INTELLIGENCE_REPORT.md) · [Catálogo local](http://127.0.0.1:8173/#catalogo) · [Resultado](docs/validacion/f3/resultado.json)
