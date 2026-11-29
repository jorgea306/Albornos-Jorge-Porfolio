# Pendientes para publicar

Documento generado por `npm run pendientes` a partir de `src/content.ts`. No lo edites a mano: cambiá el contenido y volvé a generarlo.

## Datos con `[COMPLETAR]` (1)

| Campo en `src/content.ts` | Texto actual |
| --- | --- |
| `sitio.url` | [COMPLETAR] |

## Archivos que faltan (5)

El nombre tiene que ser exactamente el de la tabla, con las mismas mayúsculas y la misma extensión.

| Ruta y nombre exactos | Para qué se usa | Tamaño en píxeles |
| --- | --- | --- |
| `public/casos/dallas-note/tarjeta.webp` | Tarjeta de "Dallas Note": Captura de la aplicación Dallas Note | 800×450 |
| `public/casos/plataforma-agentes-ia/tarjeta.webp` | Tarjeta de "Plataforma de agentes de IA multiempresa": Esquema de la plataforma de agentes de IA multiempresa | 800×450 |
| `public/retrato.webp` | Foto de Sobre mí: Retrato de Jorge Albornos | 480×480 |
| `public/cv-jorge-albornos.pdf` | CV para descargar | - |
| `public/og/general.png` | Imagen al compartir el enlace (Open Graph) | 1200×630 |

## Cómo cerrar un pendiente

1. Dato: reemplazá `[COMPLETAR]` por el valor confirmado en el campo indicado.
2. Archivo: copialo en la ruta indicada y cambiá `pendiente: true` por `pendiente: false` en `src/content.ts`. La imagen de Open Graph no tiene ese campo.
3. Revisá que ninguna captura muestre nombres o datos de clientes.
4. Corré `npm run pendientes`, `npm test` y `npm run verify`.
