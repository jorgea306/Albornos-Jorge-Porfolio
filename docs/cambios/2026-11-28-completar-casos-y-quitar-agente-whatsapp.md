# Completar casos y quitar el Agente de WhatsApp

## Qué se cambió

Se completaron datos confirmados de cuatro casos en `src/content.ts` y se eliminó por completo el caso `agente-whatsapp-ferreteria`, con su diagrama y sus pruebas.

- **Carga masiva de productos:** la imagen principal ahora es una ilustración diseñada, `public/casos/carga-masiva-productos/principal.webp` (1200×480), con `pendiente: false` y un texto alternativo nuevo. Jorge aclaró que el caso es solo un script, sin web.
- **Dallas Note:** el estado pasa a "Terminado y desplegado". Se confirmó un aprendizaje: el arranque en frío de Render no se nota, porque la información se guarda en memoria.
- **Plataforma de agentes:** el estado pasa a "En pausa". El stack queda con MySQL, PostgreSQL, MongoDB, Mongoose, TypeORM, Claude y Gemini. Se confirmó la autenticación con JWT y OAuth2 (protocolo de autorización de terceros) y se escribieron dos aprendizajes en primera persona.
- **Carga de visitas y contactos:** el rol es "Desarrollador y diseñador full stack · proyecto para un cliente", sin nombrar al cliente. Los aprendizajes se reescribieron sin afirmar pruebas que todavía no se hicieron.

## Por qué

Los textos pendientes (`COMPLETAR`) o provisorios mostraban datos sin confirmar en el sitio público. Además, Jorge decidió no publicar el Agente de WhatsApp para ferretería. Dejarlo habría mantenido un caso con stack vacío y un aprendizaje pendiente.

## Cómo funciona ahora

`content.casos` tiene 5 casos con detalle completo, todos con stack publicado:

1. Carga masiva de productos
2. Dallas Note
3. Plataforma de agentes
4. Carga de visitas y contactos (en construcción)
5. Agente de IA para peluquería (en construcción)

El Laboratorio (`Lab.tsx`) lista solo los 2 casos en desarrollo. El ciclo de "Siguiente caso" (`getSiguienteCaso`) va de Carga de visitas a la peluquería y de ahí vuelve al Caso A.

Se borró `src/diagrams/AgenteWhatsApp.tsx`. También se quitó su entrada en `src/diagrams/index.ts` y el valor `'agente-whatsapp'` de `DiagramId` en `src/content.types.ts`. Esa unión de tipos hace que el compilador avise si queda algún diagrama sin componente.

## Decisiones tomadas y alternativas descartadas

- Se quitó el caso entero, no solo se lo ocultó. Un caso oculto sigue dentro del código y de las pruebas, y podría reaparecer por error.
- No se tocó el campo `whatsapp` de `content.types.ts` ni el enlace de contacto en `content.ts`: son el WhatsApp de contacto de Jorge, no el caso.
- No se tocó el ejemplo de consulta del hero en `content.ts` (el log "agente-ferreteria"). Es un texto de ejemplo y no enlaza al caso.
- `docs/GLOSARIO.md` queda igual: la única mención de WhatsApp (entrada "Open Graph") habla de compartir links y no depende del caso.
- Los documentos anteriores de `docs/cambios/` no se editan: son historia.

## Qué revisar a futuro

- Cuando termine Carga de visitas, reemplazar los aprendizajes por los resultados de las pruebas reales y quitar el estado "En construcción".
- La peluquería sigue con `COMPLETAR` en aprendizajes y con NestJS por confirmar en el stack.
- Si se vuelve a quitar un caso, revisar estas pruebas, que dependen de la cantidad de casos: `content.test.ts`, `CaseDetail.test.tsx`, `Cases.test.tsx`, `Lab.test.tsx`, `NextCase.test.tsx` y `DiagramasVerticales.test.tsx`.
