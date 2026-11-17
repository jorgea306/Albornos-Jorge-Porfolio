# Quitar el caso "API de usuarios con NestJS"

**Qué se cambió:** se eliminó por completo el caso `api-usuarios-nestjs`. Salió de `src/content.ts`, se borró su diagrama `src/diagrams/ApiUsuarios.tsx` y se quitó el identificador `'api-usuarios'` de `DiagramId` (`src/content.types.ts`) y de `src/diagrams/index.ts`. El glosario pierde la entrada DTO.

**Por qué:** Jorge decidió no mostrar este caso en el portfolio. Dejarlo ocupaba una tarjeta del Inicio y una parada del "Siguiente caso" con casi todos los datos pendientes (`COMPLETAR`).

**Cómo funciona ahora:** el sitio queda con 6 casos completos. El Inicio muestra el destacado (Carga masiva), dos tarjetas (Dallas Note y Plataforma de agentes) y el Laboratorio con los tres casos en desarrollo. `getSiguienteCaso()` sigue el orden de `content.casos` y el ciclo es: Carga masiva, Dallas Note, Plataforma, Carga de visitas, WhatsApp, peluquería y vuelta a Carga masiva. Se ajustaron `src/content.test.ts`, `src/pages/CaseDetail.test.tsx`, `src/components/sections/Cases.test.tsx` y `src/diagrams/DiagramasVerticales.test.tsx` a los nuevos conteos.

**Decisiones:** se borró el caso en vez de ocultarlo con una bandera, porque no hay planes de volver a mostrarlo y el código muerto confunde. Se quitó DTO del glosario porque ya no aparece en ningún texto del sitio. No se tocó `docs/cambios/2026-11-09-apply-slice-8-casos-restantes.md`: es un registro histórico de lo que se hizo en ese momento.

**A tener en cuenta:** si Jorge quiere recuperar el caso, está en el historial de git (rama `feat/slice-8c-casos-whatsapp-peluqueria`). Los textos que mencionan "tres casos completos" o cifras similares en docs antiguos no se reescribieron.
