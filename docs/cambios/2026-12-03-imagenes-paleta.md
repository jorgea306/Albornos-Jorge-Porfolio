# Imágenes con la paleta nueva

**Qué se cambió:** se creó `public/og/general.png` (1200x630) y se rehízo `public/casos/carga-masiva-productos/principal.webp` (1200x480) con la paleta salvia y arena.

**Por qué:** al compartir el enlace no había imagen, y la ilustración del caso de carga masiva conservaba los colores anteriores.

**Cómo funciona ahora:** `metaPagina()`, en `src/lib/meta.ts`, apunta `og:image` a `/og/general.png`. La ilustración se muestra en el detalle del caso.

**Decisiones:** las dos se dibujaron como SVG (imagen vectorial, definida con texto) y se exportaron con la librería `sharp`. No se agregó `sharp` al proyecto porque solo se usa al generar las imágenes.

**A tener en cuenta:** LinkedIn y WhatsApp guardan la vista previa durante un tiempo; puede tardar en actualizarse.
