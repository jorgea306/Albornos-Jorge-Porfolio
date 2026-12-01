# Glosario del proyecto

Términos técnicos que aparecen en los artefactos del portfolio, explicados con ejemplos de este proyecto.

| Término | Qué significa en este proyecto |
|---|---|
| MUI (Material UI) | Librería de componentes de React con un sistema de temas. El portfolio la usa como base de componentes propios como `SectionCard` y define colores pastel en `src/theme.ts` con `createTheme`. |
| Emotion | Librería que MUI usa por debajo para generar el CSS desde JavaScript. En el prerender hay que capturar ese CSS, o el HTML de `/casos/dallas-note` saldría sin estilos. |
| SPA (Single Page Application, aplicación de una sola página) | El navegador recibe un HTML casi vacío y React arma cada pantalla con JavaScript. Es lo que genera Vite por defecto para el portfolio. |
| Prerender | En el build se ejecuta React una vez por ruta y se guarda el HTML resultante. Así, `/casos/carga-masiva-productos` llega con su texto y su Open Graph sin esperar al JavaScript. |
| Ruta | Dirección dentro del sitio que muestra una página concreta. Ejemplo: `/` muestra el Inicio y `/casos/dallas-note` muestra la página de Dallas Note. |
| Rewrite | Regla de `vercel.json` que sirve otro archivo sin cambiar la dirección. Si alguien abre una ruta sin HTML propio, Vercel devuelve la SPA y el router decide qué mostrar. |
| Vercel Analytics | Servicio de Vercel que cuenta las visitas por ruta sin usar cookies. Lo agrega el componente `<Analytics />` de `@vercel/analytics/react` en `src/root.tsx`; además hay que activarlo en el panel del proyecto. El plan gratis incluye 50.000 eventos por mes. |
| Open Graph | Etiquetas en el `<head>` que definen el título, la descripción y la imagen que aparecen al compartir un link del portfolio en LinkedIn o WhatsApp. |
| Lighthouse | Herramienta de Chrome que puntúa una página de 0 a 100 en rendimiento, accesibilidad y SEO. La meta es >= 90 en mobile. |
| SEO (Search Engine Optimization, optimización para buscadores) | Ajustes para que Google entienda y muestre bien el sitio: título, descripción y estructura de títulos. |
| Mobile first | Se diseña primero para pantallas de celular (390 px de ancho) y después se agregan estilos para pantallas más grandes. |
| Slice (PR encadenado) | Una porción chica y autónoma del trabajo que se revisa en su propio PR. Ejemplo: el slice 4 es la plantilla de detalle con los Casos A y B. |
| Hidratación | Paso en el que React toma el HTML prerenderizado y le conecta los eventos sin volver a dibujarlo. Ejemplo: `ThemeToggle` aparece en el HTML de `/` y recién responde al clic después de la hidratación. |
| Modo framework (React Router) | Forma de usar React Router donde también maneja el build y el prerender, con `react-router.config.ts` y `src/routes.ts`. Es lo que permite declarar el título de `/casos/dallas-note` con la función `meta`. |
| Spike de verificación | Prueba corta y con tiempo límite para confirmar algo no verificado antes de construir encima. Ejemplo: la primera tarea del slice 1 confirma que el HTML de `/` sale con el CSS de Emotion. |
| Carga diferida | Pedir un archivo recién cuando hace falta. Ejemplo: los videos de `/casos/dallas-note` usan `preload="none"` y solo muestran su póster hasta que el usuario toca reproducir. |
| Vitest y Testing Library | Herramientas de pruebas automáticas: Vitest ejecuta las pruebas y Testing Library renderiza componentes como los usa una persona. Ejemplo: probar que `CaseDetail` no muestra diagrama en un caso "En construcción". |
| Placeholder `[COMPLETAR]` | Marca en `src/content.ts` o imagen provisoria que indica un dato o captura que Jorge todavía tiene que cargar. |
| Contraste AA | Nivel mínimo de las pautas de accesibilidad WCAG: el texto normal necesita una relación de 4,5:1 con su fondo. `src/theme.test.ts` lo mide para cada par de colores, como el botón principal sobre la crema. |
| Fuente variable | Un solo archivo de fuente que contiene todos los pesos. Ejemplo: `@fontsource-variable/inter` sirve los pesos 400, 500 y 600 de Inter con una sola descarga. |
| Barra fija (sticky) | Encabezado que se queda pegado arriba al hacer scroll. En el portfolio es `SiteHeader`; por eso `scroll-padding-top` compensa su altura al saltar a `#casos`. |
| Ancla | Parte de la dirección que empieza con `#` y lleva a una sección de la página. Ejemplo: `/#contacto` abre el Inicio en el bloque de Contacto. |
| `prefers-reduced-motion` | Preferencia del sistema operativo para pedir menos animaciones. Si está activa, la consola del Hero muestra todas sus líneas de entrada, sin aparecer de a una. |
| IntersectionObserver | API del navegador que avisa cuándo un elemento entra en pantalla. El índice "En este caso" y la barra del Inicio la usan para resaltar lo que se está leyendo. |
| `aria-current` | Atributo HTML que le indica al lector de pantalla cuál es el elemento actual de un grupo. `SiteHeader.tsx` lo pone en el enlace de la sección que se está leyendo. |
| EPIPE (broken pipe, tubería rota) | Error al escribir en una salida que el otro programa ya cerró. En Git Bash puede aparecer al encadenar `npm run verify` con `rg`; redirigir la salida a un archivo lo evita. |
| Module augmentation (ampliación de tipos) | Técnica de TypeScript para sumar claves a los tipos de una librería, como una clave de paleta propia en MUI. El diseño la evita reusando claves existentes. |
| `figure` y `figcaption` | Etiquetas HTML para un bloque con su leyenda. `IllustrativeExample` las usa para que el lector de pantalla anuncie la consola del Hero junto con el rótulo "Ejemplo ilustrativo". |
| Pendiente visible | Un `[COMPLETAR]` que se ve en pantalla, en un atributo como `href` o en el `<head>`. `scripts/verificar-build.mjs` lo detecta y hace fallar `npm run verify`; con `--pendientes=aviso` solo avisa. |
| Denylist (lista de nombres prohibidos) | Archivo local `confidencialidad.local.json`, fuera de git, con los nombres que no pueden aparecer en el sitio. `content.test.ts` revisa el código y `verificar-build.mjs` revisa `build/client/`. |
| Portapapeles del navegador (Clipboard API) | Interfaz que permite a una página copiar texto. `Contact.tsx` llama a `navigator.clipboard.writeText` con el email; si el navegador la bloquea o no la tiene, muestra un aviso y el email sigue visible. |
| Región `aria-live` | Zona de la página cuyo texto, al cambiar, el lector de pantalla lee en voz alta sin mover el foco. En `Contact.tsx` anuncia "Email copiado". |
| Botón invertido | Botón que usa los colores del bloque al revés (fondo = color del texto, letra = color del fondo). El bloque Contacto lo usa porque el botón principal salvia se perdería sobre el fondo salvia. |
| Migas de pan (breadcrumbs) | Fila de enlaces al inicio de una página que muestra dónde está el lector. En `CaseHeader.tsx` es "Casos" (enlace a `/#casos`) seguido del título del caso, sin enlace. |
| Variante de caso (completa o corta) | Campo `variante` de cada caso en `content.ts`. La completa muestra los cuatro artículos y el diagrama; la corta, de los casos en desarrollo, solo el problema. `CaseDetail.tsx` la deja en el HTML como `data-variante`. |
| Desajuste de hidratación | Diferencia entre el HTML prerenderizado y lo que React dibuja en el navegador la primera vez; React avisa con un error. `useSeccionActiva.ts` lo evita arrancando siempre en la primera sección y cambiando recién dentro de `useEffect`. |
| Navegación circular | Recorrido en el que, después del último elemento, se vuelve al primero. `getSiguienteCaso()` lo usa para que "Siguiente caso" del último caso completo lleve al Caso A. |
| Multiempresa (multi-tenant) | Diseño en el que una misma plataforma atiende a varias empresas con sus datos separados. El caso `plataforma-agentes-ia` lo explica sin datos de clientes. |
| Monorepo | Un solo repositorio con varias aplicaciones. En Dallas Note, la API y la web viven juntas y comparten tipos de TypeScript. |
| SVG con `role="img"` | Dibujo vectorial que el lector de pantalla trata como una imagen y nombra con su `<title>` y `<desc>`. `DiagramaVertical.tsx` lo usa para que el orden de los pasos se entienda sin ver el dibujo. |
| Borrado lógico (soft delete) | Marcar un registro como borrado sin eliminarlo de la base, para poder recuperarlo. El caso `carga-visitas-contactos` lo usa en los contactos. |
| Aislamiento por usuario | Regla que limita cada consulta a los datos del usuario que la hace. En `carga-visitas-contactos`, un vendedor ve solo sus contactos y el administrador ve todos. |
| Fábrica de software (software factory) | Empresa que desarrolla sistemas a medida para otras empresas. Así se describe a Extrados Software Technology en `trayectoria` de `src/content.ts`. |
| LLM (Large Language Model, modelo de lenguaje grande) | Modelo de IA que entiende y genera texto, como Claude o Gemini. Aparece en la tecnología de Global dentro de `trayectoria` y en el grupo IA del Stack. |
| Tool calling (llamado a herramientas) | Capacidad del agente de IA de pedir que se ejecute una función definida en el backend, como buscar un cliente, en lugar de solo responder texto. Se menciona en el logro de Global de `Trajectory.tsx`. |
| Webhook | Aviso automático que un sistema envía a otro cuando ocurre un evento. En Global, los webhooks conectan al agente con los sistemas de cada empresa. |
| SDD (Spec-Driven Development, desarrollo guiado por especificación) | Forma de trabajar en la que primero se escribe qué debe hacer el sistema y después se construye a partir de eso. En Extrados, Jorge la incorporó al equipo con asistentes de IA. |
| Scrum | Método de trabajo en equipo con entregas parciales en ciclos cortos llamados sprints. En Extrados los sprints duraban de 1 a 2 semanas. |
| Code review (revisión de código) | Un desarrollador lee el código de otro antes de incorporarlo, para detectar errores y mantener un estilo común. Es parte del cargo de Líder de Tecnología React en `trayectoria`. |
| Principios SOLID | Cinco reglas para escribir código que sea fácil de cambiar sin romper lo que ya funciona. Figuran como chip del grupo Metodologías en `stack`. |
| Línea de tiempo accesible | Lista ordenada (`<ol>`) cuyo orden lo da el HTML, no el JavaScript; la línea y los puntos son solo decoración con CSS. `Trajectory.tsx` la usa para las empresas de Trayectoria. |
