// Genera docs/PENDIENTES.md a partir de src/content.ts:
//  1. cada dato marcado con [COMPLETAR], con la ruta del campo (cases.<slug>.<campo> para los casos);
//  2. cada imagen, video o CV que falta, con la ruta y el nombre exactos dentro de public/.
// Uso: `npm run pendientes`. Importa content.ts directamente, así que necesita un Node que lea TypeScript
// sin compilar (22.18 o superior; probado con 24).
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const SALIDA = 'docs/PENDIENTES.md';

const { content, COMPLETAR } = await import(pathToFileURL(resolve('src/content.ts')).href);

// Recorre el contenido completo y junta cada texto que lleva el marcador. En los casos la ruta usa el slug
// en lugar de la posición, para que siga valiendo si cambia el orden de `content.casos`.
function buscarMarcadores(valor, ruta) {
  if (typeof valor === 'string') return valor.includes(COMPLETAR) ? [{ ruta, texto: valor }] : [];
  if (Array.isArray(valor)) return valor.flatMap((item, i) => buscarMarcadores(item, `${ruta}[${i}]`));
  if (valor === null || typeof valor !== 'object') return [];
  return Object.entries(valor).flatMap(([clave, item]) => buscarMarcadores(item, ruta ? `${ruta}.${clave}` : clave));
}

function marcadores() {
  const { casos, ...resto } = content;
  return [
    ...buscarMarcadores(resto, ''),
    ...casos.flatMap((caso) => buscarMarcadores(caso, `cases.${caso.slug}`)),
  ];
}

// Un medio declarado con `pendiente: true` todavía no tiene archivo. Un video pide además su póster.
function archivosDeMedio(medio, carpeta, uso) {
  if (!medio.pendiente) return [];
  const tamano = `${medio.ancho}×${medio.alto}`;
  const archivos = [{ ruta: `${carpeta}/${medio.archivo}`, uso: `${uso}: ${medio.alt}`, tamano }];
  if (medio.poster) archivos.push({ ruta: `${carpeta}/${medio.poster}`, uso: `Póster del video: ${medio.alt}`, tamano });
  return archivos;
}

function archivosFaltantes() {
  const deCasos = content.casos.flatMap((caso) => {
    const carpeta = `public/casos/${caso.slug}`;
    return [
      ...caso.medios.flatMap((medio) => archivosDeMedio(medio, carpeta, `Detalle de "${caso.titulo}"`)),
      ...(caso.imagenTarjeta ? archivosDeMedio(caso.imagenTarjeta, carpeta, `Tarjeta de "${caso.titulo}"`) : []),
    ];
  });
  const { foto, cv } = content.inicio.sobreMi;
  const personales = archivosDeMedio(foto, 'public', 'Foto de Sobre mí');
  if (cv.pendiente) personales.push({ ruta: `public/${cv.archivo}`, uso: 'CV para descargar', tamano: '-' });
  // La imagen de Open Graph no tiene marca `pendiente`: se mira si el archivo existe.
  const compartir = [...new Set(content.casos.map((caso) => caso.seo.ogImagen))]
    .map((imagen) => `public${imagen}`)
    .filter((ruta) => !existsSync(ruta))
    .map((ruta) => ({ ruta, uso: 'Imagen al compartir el enlace (Open Graph)', tamano: '1200×630' }));
  return [...deCasos, ...personales, ...compartir];
}

const celda = (texto) => texto.replace(/\|/g, '\\|').replace(/\s+/g, ' ');

function tabla(encabezados, filas) {
  if (filas.length === 0) return 'Nada pendiente.';
  const linea = (celdas) => `| ${celdas.join(' | ')} |`;
  return [linea(encabezados), linea(encabezados.map(() => '---')), ...filas.map(linea)].join('\n');
}

const datos = marcadores();
const archivos = archivosFaltantes();

const documento = `# Pendientes para publicar

Documento generado por \`npm run pendientes\` a partir de \`src/content.ts\`. No lo edites a mano: cambiá el contenido y volvé a generarlo.

## Datos con \`${COMPLETAR}\` (${datos.length})

${tabla(
  ['Campo en `src/content.ts`', 'Texto actual'],
  datos.map(({ ruta, texto }) => [`\`${ruta}\``, celda(texto)]),
)}

## Archivos que faltan (${archivos.length})

El nombre tiene que ser exactamente el de la tabla, con las mismas mayúsculas y la misma extensión.

${tabla(
  ['Ruta y nombre exactos', 'Para qué se usa', 'Tamaño en píxeles'],
  archivos.map(({ ruta, uso, tamano }) => [`\`${ruta}\``, celda(uso), tamano]),
)}

## Cómo cerrar un pendiente

1. Dato: reemplazá \`${COMPLETAR}\` por el valor confirmado en el campo indicado.
2. Archivo: copialo en la ruta indicada y cambiá \`pendiente: true\` por \`pendiente: false\` en \`src/content.ts\`. La imagen de Open Graph no tiene ese campo.
3. Revisá que ninguna captura muestre nombres o datos de clientes.
4. Corré \`npm run pendientes\`, \`npm test\` y \`npm run verify\`.
`;

await mkdir('docs', { recursive: true });
await writeFile(SALIDA, documento, 'utf8');
console.log(`${SALIDA} generado. Datos pendientes: ${datos.length}. Archivos pendientes: ${archivos.length}.`);
