# Sección "Trayectoria" en el Inicio

**Qué se cambió:** se agregó la sección `Trayectoria` (ancla `#trayectoria`) justo antes de "Sobre mí", con una línea de tiempo vertical de las dos empresas: Global y Extrados Software Technology. También hay una entrada nueva en la barra de navegación. La bio de "Sobre mí" quedó más breve, suma una Formación de 4 líneas, y el Stack incorporó las habilidades que faltaban. Además se cerraron los `COMPLETAR` que dependían de datos ya confirmados y se unificó el cargo como "Líder de Tecnología React".

**Por qué:** la experiencia laboral vivía solo dentro de la bio de `sobreMi` (`src/content.ts`), en dos párrafos largos. Un dueño de negocio no podía ver de un vistazo qué hizo Jorge en cada empresa ni por cuánto tiempo. Con la línea de tiempo, cada cargo tiene su período y de 3 a 4 logros escritos como beneficio ("cada empresa ve solo sus datos"), no como lista de tecnologías.

**Cómo funciona ahora:**
- `src/content.types.ts` define `TextosTrayectoria`, `EmpresaTrayectoria`, `CargoTrayectoria` y `ProyectoTrayectoria`. También suma `TextosFormacion` a `TextosSobreMi` y el valor `'trayectoria'` al tipo `Ancla`.
- `src/content.ts` carga el contenido en `content.inicio.trayectoria`. Las empresas y los cargos van del más reciente al más antiguo. Extrados trae los 6 tipos de proyecto con rubro, rol y tecnología, sin nombres de clientes.
- `src/components/sections/Trajectory.tsx` dibuja una lista ordenada (`<ol>`) con una tarjeta por empresa. La línea y los puntos son bordes y pseudoelementos CSS decorativos, así que el orden lo da el HTML y no depende de JavaScript. Usa colores del tema, por eso sigue el modo claro y oscuro. En celular la tarjeta ocupa el ancho disponible.
- `src/pages/Home.tsx` monta `<Trajectory />` entre `Process` y `About`. La barra (`SiteHeader` y `NavMenu`) lee `content.navegacion.enlaces`, que ahora tiene 5 enlaces. Las etiquetas numeradas pasaron a `04 / TRAYECTORIA` y `05 / SOBRE MÍ`.
- `src/components/sections/About.tsx` muestra la Formación (`h3` y lista) bajo la bio, y `StackCard.tsx` no cambió: lee los grupos de `content.inicio.stack`, que ahora son 6 (se sumó Metodologías y "Cloud" pasó a "Cloud y herramientas").
- Pruebas: `Trajectory.test.tsx` es nuevo. Se ajustaron `content.test.ts`, `About.test.tsx`, `Home.test.tsx`, `Highlights.test.tsx` e `Inicio.test.tsx`. `scripts/verificar-build.mjs` no valida ids de sección, así que no hizo falta tocarlo.

**Decisiones y alternativas descartadas:**
- Se descartó meter todo en la bio de "Sobre mí". Dos párrafos con fechas y cargos no se pueden recorrer rápido, y la bio y la línea de tiempo repetirían lo mismo. Ahora la bio apunta a Trayectoria y no repite el detalle (lo verifica `About.test.tsx`).
- Se nombran las empresas, pero nunca los clientes finales. Los proyectos de Extrados se describen por rubro y rol. La lista de nombres prohibidos (`confidencialidad.local.json`) sigue pasando en `content.test.ts`.
- Se descartó una línea de tiempo con JavaScript (animaciones, scroll). Una lista ordenada con CSS cumple lo necesario y funciona sin hidratación.
- Los datos destacados pasaron de "Tech Lead" a "Líder de Tecnología React", igual que en la bio y los cargos.
- En el Stack se mantuvo el orden previo (Backend, IA, Frontend, Datos, Cloud) y el título "IA"; Metodologías se agregó al final. No se sacó ninguna tecnología existente.
- No se cargó GitHub nuevo: sigue el enlace que ya existía.

**A tener en cuenta:**
- Falta la revisión visual de Jorge: en celular (390 px), en modo claro y oscuro, y la barra entre 900 y 1000 px, donde ahora entra un enlace más.
- La tarjeta "Líder de Tecnología React" de los datos destacados es larga y puede ocupar dos líneas en la franja de 4 columnas.
- "PILIS" se desarrolló como "Programa de Inclusión Laboral en la Industria del Software", según confirmó Jorge.
- Jorge trabaja hoy como freelance, pero no hay una entrada de línea de tiempo para esa etapa porque no se confirmó su fecha de inicio; hoy solo se menciona en la bajada de la sección y en la bio.
- Siguen pendientes los `COMPLETAR` ajenos a este cambio: foto, CV, URL del sitio, datos de los casos e imagen para compartir.
