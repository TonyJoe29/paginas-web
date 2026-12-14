# ORIGEN · Cacao & Chocolate
Piloto comercial local 09. En esta carpeta con Node 22 o posterior

```powershell
node build.mjs
node server.mjs
```

Abrir [la mesa de cata](http://127.0.0.1:4199/). Para detener el servidor en consola usar Ctrl+C. También se puede abrir dist/index.html tras compilar. La verificación corresponde al servidor HTTP.

- [Alcance](proyecto.md) y [dirección creativa, investigación y sistema visual](decisiones.md)
- [Catálogo](src/catalogo.json) y [recursos](src/img/) con [prompts](docs/generacion.md)
- [Resultados y retrospectiva](checkpoint.md) y [guía comercial](release.md)
- [Escritorio](docs/final/1440-completa.jpg), [tableta](docs/final/768-completa.jpg), [móvil](docs/final/390-completa.jpg), [320 px](docs/final/320.jpg), [sin JavaScript](docs/final/390-sin-js-completa.jpg)
- [Ficha](docs/final/producto.jpg), [bolsa](docs/final/bolsa-320.jpg), [confirmación](docs/final/confirmacion-320.jpg)

Desde la raíz Git ejecutar `npm run verify -- origen-cacao` con Playwright y Chromium disponibles según [el protocolo](../web/README.md). El ejecutor compila una copia temporal con puerto propio y genera resultados nuevos. Las capturas entregadas son una instantánea de esta versión.