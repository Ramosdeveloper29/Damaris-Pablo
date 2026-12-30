# Damaris & Pablo — Nuestra historia

Plantilla modular de una página romántica hecha con HTML, CSS y JavaScript puro.

## Cómo visualizarla
Abre `index.html` en un navegador. Para un flujo de desarrollo más cómodo, puedes usar Live Server en VS Code.

## Personalización inicial

1. **Fecha del contador:** en `index.html`, busca:
   `data-start-date="AAAA-MM-DD"`
   y cambia el valor por la fecha real en formato `AAAA-MM-DD`.
2. **Fotografías:** reemplaza las imágenes dentro de `assets/images/` conservando los nombres usados en el HTML, o cambia las rutas.
3. **Música:** coloca un MP3 permitido en `assets/music/` con el nombre `soundtrack.mp3`.
4. **Textos:** reemplaza los textos entre corchetes `[ ... ]` en la línea del tiempo, carta y propósito.
5. **Colores:** modifica las variables CSS al inicio de `css/styles.css`.

## Estructura
- `index.html`: estructura y contenido.
- `css/styles.css`: estilos base y componentes.
- `css/responsive.css`: ajustes para pantallas pequeñas.
- `css/animations.css`: animaciones y transiciones.
- `js/main.js`: menú, preloader, scroll reveal y música.
- `js/counter.js`: contador de relación.
- `js/gallery.js`: lightbox de fotografías.
- `js/surprises.js`: mensajes sorpresa.

## Notas
- El audio no inicia automáticamente; la persona debe pulsar el botón de música.
- Las imágenes son espacios reservados: agrega tus propias fotografías.
- Google Fonts requiere conexión a internet; se usan fuentes alternativas si no carga.
- Antes de publicar, prueba los enlaces, imágenes y audio en móvil y escritorio.
