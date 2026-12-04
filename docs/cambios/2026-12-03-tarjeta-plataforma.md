# Tarjeta de la plataforma de agentes

**Qué se cambió:** se creó `public/casos/plataforma-agentes-ia/tarjeta.webp` (800x450) y se marcó como disponible en `src/content.ts`.

**Por qué:** la tarjeta del Inicio mostraba un recuadro de imagen pendiente.

**Cómo funciona ahora:** `Cases.tsx` muestra el esquema: usuario, backend, motor de IA, herramientas y auditoría, con la paleta salvia y arena.

**Decisiones:** el esquema usa los mismos pasos que el diagrama del detalle (`AgentesMultiempresa.tsx`). No incluye nombres de empresas ni cifras.

**A tener en cuenta:** si cambian los pasos del diagrama, hay que volver a generar la imagen.
