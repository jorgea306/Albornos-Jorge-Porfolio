# Slice 9: preparación para publicar (parcial)

- **Qué:** `<Analytics />` en `src/root.tsx`, sección actual resaltada en `SiteHeader.tsx` y `NavMenu.tsx`, `README.md` y `npm run pendientes`.
- **Por qué:** faltaba medir visitas, orientar al lector en el Inicio y saber qué datos y archivos completar antes de publicar.
- **Flujo nuevo:** `scripts/listar-pendientes.mjs` lee `src/content.ts` y genera `docs/PENDIENTES.md`.
- **Sin hacer:** Open Graph con dirección absoluta (faltan dominio e imagen), medición con Lighthouse y verificación en un deploy.
- **A tener en cuenta:** hay que activar Web Analytics en Vercel; `npm run verify` termina bien aunque falten datos que no se ven.
- **Artefactos SDD (Engram):** `sdd/portfolio/spec`, `sdd/portfolio/design`, `sdd/portfolio/tasks` (sección "Slice 9") y `sdd/portfolio/apply-progress`.
