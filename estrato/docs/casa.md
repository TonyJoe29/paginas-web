# Casa de Estudiantes Vértice

Proyecto académico del cuarto semestre en Mazatlán. Autor Leonardo Villanueva Inzunza en colaboración con Andrés González Angulo. Fuente primaria local PORTAFOLIO LEONARDO VILLANUEVA.pdf, sin URL ni permiso de redistribución. El script comprueba su SHA-256. La paginación física del archivo es la siguiente.

| Hoja | Contenido |
|---|---|
| 3 | Perspectiva desde la cancha |
| 4 | Texto del proyecto y croquis |
| 5 | Planta baja y nivel de habitaciones |
| 6 | Planta de conjunto |
| 7 | Fachada principal y corte transversal |
| 8 | Fachada lateral y corte longitudinal |

El paquete estándar utiliza seis diagramas SVG originales de lectura conceptual. No son calcos, mediciones, reconstrucciones exactas ni documentos técnicos. Se omiten las cotas y no se afirma su ejecución. Las anotaciones son interpretaciones editoriales del portafolio.

## Consulta privada

Desde estrato, tras construir dist, ejecutar con PowerShell y Poppler disponible en PATH. Usa el Python incluido con Codex o Python con Pillow. No instala dependencias. Se necesita espacio local para la copia y una imagen temporal de hasta 13 MB.

```powershell
./privado.ps1
Set-Location "$env:LOCALAPPDATA/EstratoPrivado"
node server.mjs
```

El script rasteriza únicamente las hojas 3 a 8 en una copia aislada del sitio. Evitar compartir esa carpeta o capturas de esta versión. Detener con Ctrl+C. En el visor, elegir lámina, ampliar y usar Tab o Mayús+Tab para enfocar la lámina y recorrerla con flechas. El botón del porcentaje restablece el encuadre.
