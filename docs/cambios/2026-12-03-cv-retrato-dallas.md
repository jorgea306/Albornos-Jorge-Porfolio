# CV, retrato y tarjeta de Dallas Note

**Qué se cambió:** se cargaron `public/cv-jorge-albornos.pdf`, `public/retrato.webp` (480x480) y `public/casos/dallas-note/tarjeta.webp` (800x450). Los tres quedaron disponibles en `src/content.ts`.

**Por qué:** eran los últimos archivos pendientes del sitio.

**Cómo funciona ahora:** `About.tsx` muestra la foto y el botón "Descargar CV". `Cases.tsx` muestra la tarjeta de Dallas Note.

**Decisiones:** la tarjeta usa la pantalla de inicio de sesión, porque el resto de la aplicación requiere una cuenta. Se ajustaron los tests que esperaban archivos pendientes.

**A tener en cuenta:** una captura del tablero mostraría mejor la aplicación. El CV publicado incluye datos de contacto.
