# URL pública del sitio

**Qué se cambió:** se cargó `https://jorge-albornos.vercel.app` en `content.sitio.url`. La etiqueta `og:image` (la imagen que se ve al compartir un enlace) ahora lleva la dirección completa.

**Por qué:** LinkedIn y WhatsApp necesitan la dirección completa para descargar la imagen. Con una ruta como `/og/general.png` la vista previa puede salir sin imagen.

**Cómo funciona ahora:** `metaPagina()`, en `src/lib/meta.ts`, une la ruta de la imagen con `content.sitio.url`. Lo usan el Inicio, el detalle de caso y la página no encontrada. El test está en `src/lib/meta.test.ts`.

**Decisiones:** se arma la dirección en `metaPagina()` para no repetir el dominio en cada página ni en cada caso.

**A tener en cuenta:** falta crear `public/og/general.png` (1200x630). Si cambia el dominio, hay que actualizar `content.sitio.url`.
