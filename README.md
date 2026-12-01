# Portfolio de Jorge Albornos

Sitio personal con servicios, casos de estudio, trayectoria y contacto. Está hecho con React, React Router y Material UI (MUI). En el build, cada ruta se guarda como un archivo HTML ya armado, así que no necesita servidor.

| Quiero... | Ir a |
|---|---|
| Verlo en mi máquina | [Correr](#correr) |
| Cambiar un texto, un dato o una imagen | [Editar `src/content.ts`](#editar-srccontentts) |
| Subirlo a internet | [Publicar](#publicar) |
| Saber qué falta completar | [`docs/PENDIENTES.md`](docs/PENDIENTES.md) |

## Correr

Necesitás Node 24.15 o superior (también sirve Node 22 desde la versión 22.22.2).

```bash
npm install
npm run dev
```

`npm run dev` muestra en la terminal la dirección local donde quedó el sitio.

| Comando | Qué hace |
|---|---|
| `npm test` | Corre las pruebas automáticas con Vitest. |
| `npm run typecheck` | Genera los tipos de las rutas y revisa TypeScript. |
| `npm run build` | Genera el sitio en `build/client/`. |
| `npm run verify` | Hace el build y lo revisa con `scripts/verificar-build.mjs`. |
| `npm run pendientes` | Regenera `docs/PENDIENTES.md`. |

Para ver el resultado del build tal como se publica, corré `npx serve build/client` después de `npm run build`.

## Editar `src/content.ts`

Todo el texto visible y los datos están en `src/content.ts`; los componentes no tienen texto fijo. Los tipos de cada campo están en `src/content.types.ts`, así que un campo mal escrito falla en `npm run typecheck`.

| Para cambiar... | Buscá |
|---|---|
| Nombre, título y descripción del sitio | `content.sitio` |
| Enlaces de la barra y del pie | `content.navegacion` y `content.redes` |
| Secciones del Inicio | `content.inicio` (`hero`, `servicios`, `trayectoria`, `sobreMi`, `contacto`, etc.) |
| Un caso de estudio | `content.casos` |

- **Agregar un caso:** sumalo a `content.casos` con `casoBase()`. La página `/casos/<slug>` se genera sola, sin tocar el router. Si es un caso completo, necesita además su diagrama en `src/diagrams/`.
- **Orden de los casos:** el orden del arreglo define las tarjetas del Inicio y el enlace "Siguiente caso".
- **Dato sin confirmar:** escribí `COMPLETAR`. Si se ve en pantalla, `npm run verify` falla.
- **Imágenes y videos:** van en `public/casos/<slug>/`. Después de copiar el archivo, cambiá `pendiente: true` por `pendiente: false`.
- **Foto y CV:** van en `public/` y se muestran solo con `pendiente: false`.

Algunas pruebas dependen de la cantidad y el orden de los casos o de datos concretos. Si cambiás eso a propósito, `npm test` te indica qué prueba actualizar.

Después de editar, corré:

```bash
npm run pendientes
npm test
npm run verify
```

## Publicar

El sitio se publica en Vercel. `vercel.json` ya define el comando de build (`npm run verify`) y la carpeta de salida (`build/client`).

### Primera vez

1. Revisá que los términos del plan Hobby de Vercel permitan el uso que vas a darle.
2. En Vercel, importá el repositorio de GitHub y elegí el preset **Other**.
3. En el panel del proyecto, activá **Web Analytics**. Sin ese paso, `<Analytics />` no registra visitas.
4. Hacé el deploy y abrí la dirección `*.vercel.app` que te asigna Vercel.

### Cada cambio

1. Revisá la confidencialidad (ver abajo).
2. Subí los cambios. Vercel corre `npm run verify`: si falla, no publica y queda la versión anterior.
3. En los deploys de vista previa, los datos pendientes solo generan un aviso.

### Confidencialidad antes de publicar

El repositorio es público. La lista de nombres que no pueden aparecer vive en `confidencialidad.local.json`, un archivo que git ignora:

```json
{ "denylist": ["Nombre protegido"] }
```

Con ese archivo en tu máquina, `npm test` revisa `src/`, `public/` y `docs/`, y `npm run verify` revisa `build/client/`. Vercel no lo tiene, así que allá esa revisión se omite: corré los dos comandos antes de subir. Las capturas y los videos se revisan a ojo.

### Qué falta todavía

`npm run verify` puede terminar bien aunque queden pendientes que no se ven en pantalla. La lista completa está en [`docs/PENDIENTES.md`](docs/PENDIENTES.md).

Además, la vista previa al compartir un enlace necesita el dominio real en `content.sitio.url` y la imagen `public/og/general.png`. Falta también que `og:image` use la dirección completa del sitio.
