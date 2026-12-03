# Paleta salvia y arena

**Qué se cambió:** los colores del sitio pasan a la paleta que eligió Jorge: `#EDE0CF`, `#CDB79C`, `#A8BFAF`, `#6F9A80` y `#2C5A45`.

**Por qué:** reemplaza los tonos anteriores, más claros y saturados, por una gama más apagada.

**Cómo funciona ahora:** todo se define en `src/theme.ts`. En modo claro, `#EDE0CF` es el fondo y `#2C5A45` el botón principal. En oscuro, `#A8BFAF` es el botón y `#6F9A80` el borde de los botones de contorno.

**Decisiones:** los fondos oscuros, el color de las tarjetas y los textos son tonos derivados. Los cinco colores solos no alcanzan para leer bien. `#6F9A80` no se usa como color de texto porque no tiene contraste suficiente sobre el crema.

**A tener en cuenta:** la imagen `public/casos/carga-masiva-productos/principal.webp` conserva los colores anteriores. La imagen `og/general.png`, todavía pendiente, debería usar esta paleta.
