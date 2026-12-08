# robots.txt y medición de rendimiento

**Qué se cambió:** se agregó `public/robots.txt`, que permite a los buscadores recorrer todo el sitio.

**Por qué:** sin ese archivo, `/robots.txt` devolvía la página HTML de respaldo de `vercel.json` y Lighthouse marcaba 36 errores.

**Medición (mobile, en producción, desde la máquina de desarrollo):** accesibilidad 100. Rendimiento entre 90 y 99 en la mayoría de las páginas; `dallas-note` 86-87 y `carga-visitas-contactos` 79-90.

**Rendimiento:** lo que baja el puntaje es el tiempo de bloqueo. En `dallas-note` el hilo principal trabaja 1,6 s: unos 0,6 s ejecutando JavaScript y 0,4 s calculando estilos y posiciones. Lighthouse no detectó JavaScript sin usar.

**Decisiones:** no se cambió código de rendimiento. No apareció una causa puntual con arreglo corto.

**A tener en cuenta:** repetir la medición en PageSpeed Insights, que usa servidores de Google, antes de optimizar.
