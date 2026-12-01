import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

const SCRIPT = join(process.cwd(), 'scripts', 'listar-pendientes.mjs');
const carpetas: string[] = [];

interface Fixture {
  url: string;
  pendiente: boolean;
}

// Contenido mínimo con la misma forma que src/content.ts, para probar el script sin depender de los datos reales.
function contenido({ url, pendiente }: Fixture) {
  const medio = (archivo: string) => ({ tipo: 'imagen', archivo, alt: 'Captura', ancho: 800, alto: 450, pendiente });
  return {
    sitio: { url },
    inicio: { sobreMi: { foto: medio('retrato.webp'), cv: { archivo: 'cv.pdf', texto: 'CV', pendiente } } },
    casos: [
      {
        slug: 'caso-uno',
        titulo: 'Caso uno',
        aprendizajes: ['Confirmado', pendiente ? 'Falta la cifra [COMPLETAR]' : 'Otro'],
        medios: [{ ...medio('demo.mp4'), tipo: 'video', poster: 'demo-poster.webp' }],
        imagenTarjeta: medio('tarjeta.webp'),
        seo: { ogImagen: '/og/general.png' },
      },
    ],
  };
}

// Corre el script en una carpeta temporal (lee y escribe rutas relativas) y devuelve el documento generado.
function generar(fixture: Fixture, archivos: string[] = []) {
  const dir = mkdtempSync(join(tmpdir(), 'pendientes-'));
  carpetas.push(dir);
  const escribir = (ruta: string, texto: string) => {
    mkdirSync(dirname(join(dir, ruta)), { recursive: true });
    writeFileSync(join(dir, ruta), texto);
  };
  escribir('package.json', '{"type":"module"}');
  escribir(
    'src/content.ts',
    `export const COMPLETAR: string = '[COMPLETAR]';\nexport const content = ${JSON.stringify(contenido(fixture))};\n`,
  );
  for (const ruta of archivos) escribir(ruta, 'x');
  const resultado = spawnSync(process.execPath, [SCRIPT], { cwd: dir, encoding: 'utf8' });
  expect(resultado.status, resultado.stderr).toBe(0);
  return readFileSync(join(dir, 'docs', 'PENDIENTES.md'), 'utf8');
}

afterEach(() => {
  for (const dir of carpetas.splice(0)) rmSync(dir, { recursive: true, force: true });
});

describe('listar-pendientes.mjs', () => {
  it('lista cada [COMPLETAR] con la ruta de su campo (cases.<slug>.<campo> en los casos)', () => {
    const documento = generar({ url: '[COMPLETAR]', pendiente: true });
    expect(documento).toContain('## Datos con `[COMPLETAR]` (2)');
    expect(documento).toContain('| `sitio.url` | [COMPLETAR] |');
    expect(documento).toContain('| `cases.caso-uno.aprendizajes[1]` | Falta la cifra [COMPLETAR] |');
  });

  it('lista cada archivo que falta con su ruta y nombre exactos, incluido el póster del video', () => {
    const documento = generar({ url: 'listo', pendiente: true });
    for (const ruta of [
      'public/casos/caso-uno/demo.mp4',
      'public/casos/caso-uno/demo-poster.webp',
      'public/casos/caso-uno/tarjeta.webp',
      'public/retrato.webp',
      'public/cv.pdf',
      'public/og/general.png',
    ]) {
      expect(documento).toContain(`\`${ruta}\``);
    }
    expect(documento).toContain('## Archivos que faltan (6)');
  });

  it('dice que no queda nada cuando los datos están y los archivos existen', () => {
    const documento = generar({ url: 'listo', pendiente: false }, ['public/og/general.png']);
    expect(documento).toContain('## Datos con `[COMPLETAR]` (0)');
    expect(documento).toContain('## Archivos que faltan (0)');
    expect(documento.match(/Nada pendiente\./g)).toHaveLength(2);
  });
});
