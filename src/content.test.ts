import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { COMPLETAR, content, getCaseBySlug, getSiguienteCaso } from './content';

const RAIZ = process.cwd();
const ARCHIVO_DENYLIST = join(RAIZ, 'confidencialidad.local.json');

describe('content.ts', () => {
  it('tiene slugs unicos', () => {
    const slugs = content.casos.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('getCaseBySlug devuelve el caso o undefined', () => {
    expect(getCaseBySlug('dallas-note')?.titulo).toBe('Dallas Note');
    expect(getCaseBySlug('no-existe')).toBeUndefined();
  });

  it('la variante corta no incluye arquitectura', () => {
    for (const caso of content.casos.filter((c) => c.variante === 'corta')) {
      expect(caso.arquitectura, caso.slug).toBeUndefined();
    }
  });

  it('las metricas estimadas estan rotuladas como estimadas', () => {
    for (const caso of content.casos) {
      for (const metrica of caso.resultados ?? []) {
        if (metrica.tipo === 'estimado') {
          expect(metrica.etiqueta, caso.slug).toMatch(/estimad/i);
        }
      }
    }
  });

  it('ordena los casos: A, Dallas Note, Plataforma, API, Carga de visitas, WhatsApp y peluquería', () => {
    expect(content.casos.map((c) => c.slug)).toEqual([
      'carga-masiva-productos',
      'dallas-note',
      'plataforma-agentes-ia',
      'carga-visitas-contactos',
      'agente-whatsapp-ferreteria',
      'peluqueria-agente-ia',
    ]);
  });

  it('solo el Caso A es destacado, con progreso, y repite 652 productos y 6,5 minutos', () => {
    const destacados = content.casos.filter((c) => c.destacado);
    expect(destacados.map((c) => c.slug)).toEqual(['carga-masiva-productos']);
    const [casoA] = destacados;
    expect(casoA.destacado?.resultado).toContain('652');
    expect(casoA.destacado?.resultado).toContain('6,5');
    expect(casoA.progreso?.texto).toBe('planilla.xlsx · 2 columnas → 652 / 652 productos · 6,5 min');
  });

  it('el Caso A tiene título largo, 4 métricas con la estimada explicada (43,5 h), terminal y diagrama de 3 cajas', () => {
    const casoA = getCaseBySlug('carga-masiva-productos')!;
    expect(casoA.tituloLargo).toBe('De una planilla de dos columnas a una tienda online completa en minutos');
    expect(casoA.tituloLargo).not.toBe(casoA.titulo);
    expect(casoA.resultados?.map((m) => m.valor)).toEqual(['652', '6,5 min', '43,5 h', '2']);
    const estimadas = casoA.resultados!.filter((m) => m.tipo === 'estimado');
    expect(estimadas).toHaveLength(1);
    expect(estimadas[0].etiqueta).toContain('652 productos × 4 min');
    expect(casoA.terminal?.lineas[0].texto).toBe('node cargar-productos.js planilla.xlsx');
    expect(casoA.terminal?.lineas.at(-1)?.texto).toBe('652 / 652 productos cargados · 6m 30s');
    expect(casoA.arquitectura?.diagrama).toBe('carga-masiva');
    expect(casoA.aprendizajes.length).toBeGreaterThanOrEqual(2);
    expect(casoA.solucion.length).toBeGreaterThan(0);
  });

  it('el Caso A tiene Rol y Estado escritos; el Estado de los casos en desarrollo es "En construcción"', () => {
    const { metadatos } = getCaseBySlug('carga-masiva-productos')!;
    expect([metadatos.rol, metadatos.estado]).toEqual(['Desarrollo completo', 'En uso']);
    for (const caso of content.casos.filter((c) => c.estado === 'en-desarrollo')) {
      expect(caso.metadatos.estado, caso.slug).toBe('En construcción');
    }
  });

  it('el Laboratorio rotula sus casos como "EN CONSTRUCCIÓN" y ningún rótulo del sitio dice "En desarrollo"', () => {
    expect(content.inicio.casos.laboratorio.etiqueta).toBe('EN CONSTRUCCIÓN');
    // Se busca el rótulo exacto: "Técnico Superior en Desarrollo de Software" es un título y no se toca.
    expect(JSON.stringify(content)).not.toMatch(/"EN DESARROLLO"|"En desarrollo"/);
  });

  it('ningún caso lleva duración: los metadatos son solo Rol, Stack y Estado', () => {
    for (const caso of content.casos) {
      expect(Object.keys(caso.metadatos).sort(), caso.slug).toEqual(['estado', 'rol', 'stack']);
    }
    expect(Object.keys(content.detalle.metadatos).sort()).toEqual(['estado', 'rol', 'stack']);
    expect(JSON.stringify(content)).not.toMatch(/duraci[oó]n/i);
  });

  it('las 2 tarjetas del Inicio tienen espacio de imagen y chips; los casos en desarrollo no', () => {
    const tarjetas = content.casos.filter((c) => c.estado === 'publicado' && !c.destacado);
    expect(tarjetas).toHaveLength(2);
    for (const caso of tarjetas) {
      expect(caso.imagenTarjeta, caso.slug).toBeDefined();
      expect(caso.chips?.length, caso.slug).toBeGreaterThan(0);
    }
    for (const caso of content.casos.filter((c) => c.estado === 'en-desarrollo')) {
      expect(caso.imagenTarjeta, caso.slug).toBeUndefined();
    }
  });

  it('cada medio existe en public/casos/<slug>/ o esta marcado como pendiente', () => {
    for (const caso of content.casos) {
      const medios = [...caso.medios, ...(caso.imagenTarjeta ? [caso.imagenTarjeta] : [])];
      for (const medio of medios) {
        if (medio.pendiente) continue;
        const ruta = join(RAIZ, 'public', 'casos', caso.slug, medio.archivo);
        expect(existsSync(ruta), ruta).toBe(true);
      }
    }
  });

  it('foto y CV: pendiente es false solo si el archivo existe en public/ (los dos sentidos)', () => {
    const { foto, cv } = content.inicio.sobreMi;
    for (const { archivo, pendiente } of [foto, cv]) {
      const existe = existsSync(join(RAIZ, 'public', archivo));
      expect(pendiente, archivo).toBe(!existe);
    }
  });

  it('los datos confirmados de Jorge ya no llevan COMPLETAR (4+ años, título técnico, bio, LinkedIn)', () => {
    const { destacados, sobreMi, trayectoria } = content.inicio;
    expect(destacados.items.find((d) => d.valor.startsWith('4+ años'))?.valor).toBe('4+ años');
    expect(sobreMi.subtitulo).toBe('Técnico Superior en Desarrollo de Software');
    expect(sobreMi.parrafos.join(' ')).not.toContain(COMPLETAR);
    expect(content.redes.linkedin.url).toBe('https://linkedin.com/in/jorge-albornos');
    expect(JSON.stringify(destacados)).not.toContain(COMPLETAR);
    expect(JSON.stringify(trayectoria)).not.toContain(COMPLETAR);
  });

  it('los pendientes que quedan fuera de esta tarea siguen marcados (foto, CV, URL del sitio, casos)', () => {
    const { foto, cv } = content.inicio.sobreMi;
    expect([foto.pendiente, cv.pendiente]).toEqual([true, true]);
    expect(content.sitio.url).toBe(COMPLETAR);
    expect(JSON.stringify(content.casos)).toContain(COMPLETAR);
  });

  it('la bio tiene dos párrafos, nombra a Extrados y Global y dice que hoy trabaja como freelance', () => {
    const { parrafos } = content.inicio.sobreMi;
    expect(parrafos).toHaveLength(2);
    expect(parrafos.join(' ')).toContain('Extrados');
    expect(parrafos.join(' ')).toContain('Global');
    expect(parrafos[1]).toContain('freelance');
    expect(parrafos[0]).toContain('febrero de 2022');
  });

  it('la barra enlaza las secciones en el orden de la página, con Trayectoria justo antes de Sobre mí', () => {
    expect(content.navegacion.enlaces.map((e) => e.ancla)).toEqual([
      'servicios',
      'casos',
      'proceso',
      'trayectoria',
      'sobre-mi',
    ]);
    expect(content.navegacion.enlaces.map((e) => e.texto)).toEqual([
      'Servicios',
      'Casos',
      'Proceso',
      'Trayectoria',
      'Sobre mí',
    ]);
    expect(content.inicio.trayectoria.id).toBe('trayectoria');
  });

  it('las etiquetas numeradas de las secciones siguen el orden 01 a 05', () => {
    const { servicios, casos, proceso, trayectoria, sobreMi } = content.inicio;
    const etiquetas = [servicios, casos, proceso, trayectoria, sobreMi].map((s) => s.encabezado.etiqueta.slice(0, 2));
    expect(etiquetas).toEqual(['01', '02', '03', '04', '05']);
  });

  it('el cargo se escribe "Líder de Tecnología React" y no queda ningún "Tech Lead" en los textos del sitio', () => {
    const texto = JSON.stringify(content);
    expect(texto).toContain('Líder de Tecnología React');
    expect(texto).not.toMatch(/Tech Lead/i);
  });
});

describe('Trayectoria', () => {
  const { trayectoria } = content.inicio;
  const [global, extrados] = trayectoria.empresas;

  it('tiene dos empresas, de la más reciente a la más antigua, con sus cargos', () => {
    expect(trayectoria.empresas.map((e) => e.nombre)).toEqual(['Global', 'Extrados Software Technology']);
    expect(global.cargos.map((c) => c.titulo)).toEqual(['Desarrollador Backend y Agentes de IA']);
    expect(extrados.cargos.map((c) => c.titulo)).toEqual(['Líder de Tecnología React', 'Desarrollador Full Stack']);
  });

  it('cada empresa y cada cargo trae período, entre 3 y 4 logros y tecnologías', () => {
    for (const empresa of trayectoria.empresas) {
      expect(empresa.periodo.trim(), empresa.nombre).not.toBe('');
      expect(empresa.stack.length, empresa.nombre).toBeGreaterThan(0);
      for (const cargo of empresa.cargos) {
        expect(cargo.periodo.trim(), cargo.titulo).not.toBe('');
        expect(cargo.logros.length, cargo.titulo).toBeGreaterThanOrEqual(3);
        expect(cargo.logros.length, cargo.titulo).toBeLessThanOrEqual(4);
      }
    }
  });

  it('los períodos cierran las fechas confirmadas: febrero de 2022 a marzo de 2026 en Extrados y marzo a septiembre de 2026 en Global', () => {
    expect(extrados.periodo).toBe('Febrero de 2022 – marzo de 2026');
    expect(extrados.cargos.map((c) => c.periodo)).toEqual([
      'Enero de 2025 – marzo de 2026',
      'Febrero de 2022 – enero de 2025',
    ]);
    expect(global.periodo).toBe('Marzo – septiembre de 2026');
  });

  it('Extrados trae los 6 tipos de proyecto con rubro, rol y tecnología; Global no trae proyectos', () => {
    expect(global.proyectos).toBeUndefined();
    expect(extrados.proyectos).toHaveLength(6);
    for (const proyecto of extrados.proyectos!) {
      expect([proyecto.rubro, proyecto.rol, proyecto.tecnologia].every((d) => d.trim() !== ''), proyecto.rubro).toBe(true);
    }
    expect(trayectoria.rotulos.proyectos).toContain('clientes confidenciales');
    expect(trayectoria.rotulos.confidencial).toBe('Clientes confidenciales: sin nombres ni capturas.');
  });

  it('el stack de cada empresa sale de los datos confirmados de Jorge', () => {
    expect(extrados.stack).toEqual([
      'React',
      'Redux',
      'Vue 2',
      'TypeScript',
      'NestJS',
      'TypeORM',
      'MySQL',
      'MongoDB',
      'AWS EC2',
    ]);
    expect(global.stack).toContain('NestJS');
    expect(global.stack).toContain('Webhooks');
  });

  it('la Formación tiene 4 estudios con su institución', () => {
    const { items } = content.inicio.sobreMi.formacion;
    expect(items).toHaveLength(4);
    expect(items.every((e) => e.institucion.trim() !== '')).toBe(true);
  });

  it('el Stack suma las habilidades de Jorge sin sacar las anteriores y agrega Metodologías', () => {
    const grupos = Object.fromEntries(content.inicio.stack.grupos.map((g) => [g.titulo, g.tecnologias]));
    expect(Object.keys(grupos)).toEqual(['Backend', 'IA', 'Frontend', 'Datos', 'Cloud y herramientas', 'Metodologías']);
    expect(grupos.Backend).toEqual(expect.arrayContaining(['Node.js', 'NestJS', 'TypeORM', 'JWT y OAuth2', 'APIs REST']));
    expect(grupos.Frontend).toEqual(expect.arrayContaining(['React', 'Material UI', 'React Router', 'Redux Toolkit', 'Vue.js']));
    expect(grupos.Datos).toEqual(['MySQL', 'MongoDB', 'Firebase']);
    expect(grupos['Cloud y herramientas']).toEqual(expect.arrayContaining(['AWS EC2', 'Vercel', 'Git']));
    expect(grupos.Metodologías).toEqual(['Scrum', 'Code reviews', 'Mentoría', 'Principios SOLID']);
  });

});

describe('content.ts (marcador)', () => {
  it('exporta el marcador COMPLETAR', () => {
    expect(COMPLETAR).toBe('[COMPLETAR]');
  });
});

function listarArchivos(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((nombre) => {
    const ruta = join(dir, nombre);
    return statSync(ruta).isDirectory() ? listarArchivos(ruta) : [ruta];
  });
}

// Palabra completa y con mayusculas exactas: evita falsos positivos como "globalThis".
// Ojo: dentro de un template literal el limite de palabra se escribe `\\b`; con `\b` seria un backspace.
function contieneNombre(texto: string, nombre: string): boolean {
  return new RegExp(`\\b${nombre}\\b`).test(texto);
}

describe('contieneNombre', () => {
  it('detecta el nombre como palabra completa', () => {
    expect(contieneNombre('Carga de productos para Acme Shop', 'Acme')).toBe(true);
  });

  it('no marca falsos positivos', () => {
    expect(contieneNombre('usa acmeThing y acme/utils', 'Acme')).toBe(false);
    expect(contieneNombre('una tienda online', 'Acme')).toBe(false);
  });
});

// La lista de nombres confidenciales vive fuera de git (repo publico). Sin el archivo, se omite.
describe.skipIf(!existsSync(ARCHIVO_DENYLIST))('confidencialidad', () => {
  it('src/, public/ y docs/ no contienen nombres de la denylist local', () => {
    const { denylist } = JSON.parse(readFileSync(ARCHIVO_DENYLIST, 'utf8')) as { denylist: string[] };
    const archivos = ['src', 'public', 'docs']
      .flatMap((carpeta) => listarArchivos(join(RAIZ, carpeta)))
      .filter((ruta) => /\.(tsx?|json|svg|html|css|md|txt)$/.test(ruta));
    const hallazgos: string[] = [];
    for (const archivo of archivos) {
      const texto = readFileSync(archivo, 'utf8');
      for (const nombre of denylist) {
        if (contieneNombre(texto, nombre)) hallazgos.push(`${archivo}: ${nombre}`);
      }
    }
    expect(hallazgos).toEqual([]);
  });
});

// Voseo (portfolio-content R7): lista fija de tuteo = union de la spec y del diseno.
// "tu/tus" como posesivo es valido ("a tu negocio"), por eso no figura en la lista.
const FORMAS_DE_TUTEO = ['Contáctame', 'puedes', 'tienes', 'quieres', 'cuéntame', 'escríbeme', 'para ti'];

// Dentro de un template literal la barra se escribe doble: con `\p` suelto se pierde y queda `p{L}`.
function marcaForma(frase: string, forma: string): boolean {
  return new RegExp(`(?<![\\p{L}])${forma}(?![\\p{L}])`, 'iu').test(frase);
}

function contieneTuteo(frase: string): boolean {
  return FORMAS_DE_TUTEO.some((forma) => marcaForma(frase, forma));
}

describe('tono de los textos', () => {
  const texto = JSON.stringify(content);

  it.each(FORMAS_DE_TUTEO)('no usa la forma de tuteo "%s"', (forma) => {
    expect(marcaForma(texto, forma)).toBe(false);
  });

  it('el posesivo "a tu negocio" no se marca como tuteo', () => {
    expect(texto).toMatch(/a tu negocio/);
    expect(contieneTuteo('le ahorran horas a tu negocio')).toBe(false);
    expect(contieneTuteo('si quieres, escríbeme')).toBe(true);
  });

  it('respeta el límite de palabra (regresión de la barra perdida en \\p{L})', () => {
    expect(contieneTuteo('el grupuedes raro')).toBe(false);
    expect(contieneTuteo('lo que {puedes}')).toBe(true);
  });
});

const COMPLETOS = [
  'carga-masiva-productos',
  'dallas-note',
  'plataforma-agentes-ia',
  'carga-visitas-contactos',
  'agente-whatsapp-ferreteria',
  'peluqueria-agente-ia',
];

describe('casos completos y cortos', () => {
  const completos = content.casos.filter((c) => c.variante === 'completa');
  const cortos = content.casos.filter((c) => c.variante === 'corta');

  it('los 6 casos completos son los esperados', () => {
    expect(completos.map((c) => c.slug)).toEqual(COMPLETOS);
  });

  it.each(COMPLETOS)('%s tiene arquitectura, al menos 2 aprendizajes y los 3 metadatos', (slug) => {
    const caso = getCaseBySlug(slug)!;
    expect(caso.arquitectura, slug).toBeDefined();
    expect(caso.aprendizajes.length, slug).toBeGreaterThanOrEqual(2);
    const { rol, stack, estado } = caso.metadatos;
    expect([rol, estado].every((dato) => dato.trim() !== ''), slug).toBe(true);
    // El stack del agente de WhatsApp se publica más adelante: la cabecera omite la fila mientras esté vacío.
    if (slug !== 'agente-whatsapp-ferreteria') expect(stack.length, slug).toBeGreaterThan(0);
    expect(caso.solucion.length, slug).toBeGreaterThan(0);
  });

  it('cada caso completo apunta a un diagrama distinto', () => {
    const ids = completos.map((c) => c.arquitectura!.diagrama);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('todo caso completo con resultados trae al menos una cifra numérica o COMPLETAR', () => {
    for (const caso of completos.filter((c) => c.resultados)) {
      const hayCifra = caso.resultados!.some((m) => /\d/.test(m.valor) || m.valor.includes(COMPLETAR));
      expect(hayCifra, caso.slug).toBe(true);
    }
  });

  it('Dallas Note trae 3 métricas', () => {
    expect(getCaseBySlug('dallas-note')!.resultados!.map((m) => m.valor)).toEqual(['2', '2', 'USD 0']);
  });

  it('la Plataforma no trae resultados y no incluye la nota privada de Jorge', () => {
    const plataforma = getCaseBySlug('plataforma-agentes-ia')!;
    expect(plataforma.resultados).toBeUndefined();
    expect(JSON.stringify(plataforma)).not.toMatch(/Nota de Jorge|empleador/i);
  });

  it('las afirmaciones sin confirmar de los casos llevan COMPLETAR', () => {
    const dallas = getCaseBySlug('dallas-note')!;
    expect(dallas.aprendizajes[0]).toContain(COMPLETAR);
    const plataforma = getCaseBySlug('plataforma-agentes-ia')!;
    expect(plataforma.solucion.find((d) => d.includes('JWT'))).toContain(COMPLETAR);
    expect(plataforma.metadatos.stack).toContain(COMPLETAR);
  });

  it('la Plataforma suma el orquestador, el clasificador y las integraciones sin nombres internos de la empresa', () => {
    const texto = getCaseBySlug('plataforma-agentes-ia')!.solucion.join(' ');
    expect(texto).toContain('orquestador');
    expect(texto).toContain('clasificador');
    expect(texto).toContain('clientes, contactos, calendario y tareas');
    expect(texto).not.toMatch(/SIC|CRM core/);
  });

  it('Carga de visitas y contactos está en construcción con detalle completo, sin cifras y con lo a confirmar en COMPLETAR', () => {
    const caso = getCaseBySlug('carga-visitas-contactos')!;
    expect([caso.estado, caso.variante, caso.metadatos.estado]).toEqual(['en-desarrollo', 'completa', 'En construcción']);
    expect(caso.imagenTarjeta).toBeUndefined();
    expect(caso.arquitectura?.diagrama).toBe('carga-visitas');
    expect(caso.resultados).toBeUndefined();
    for (const aprendizaje of caso.aprendizajes) expect(aprendizaje).toContain(COMPLETAR);
    expect(caso.metadatos.rol).toContain(COMPLETAR);
    expect(caso.solucion).toHaveLength(7);
  });

  it('el agente de WhatsApp y la peluquería están en construcción con detalle completo, sin tarjetas de resultado y con lo pendiente en COMPLETAR', () => {
    for (const slug of ['agente-whatsapp-ferreteria', 'peluqueria-agente-ia']) {
      const caso = getCaseBySlug(slug)!;
      expect([caso.estado, caso.variante, caso.metadatos.estado], slug).toEqual(['en-desarrollo', 'completa', 'En construcción']);
      expect(caso.imagenTarjeta, slug).toBeUndefined();
      expect(caso.resultados, slug).toBeUndefined();
    }
    const whatsapp = getCaseBySlug('agente-whatsapp-ferreteria')!;
    expect(whatsapp.arquitectura?.diagrama).toBe('agente-whatsapp');
    expect(whatsapp.metadatos.stack).toEqual([]);
    expect(whatsapp.solucion).toHaveLength(2);
    expect(whatsapp.solucion.join(' ')).not.toMatch(/deriva|persona/i);
    expect(whatsapp.aprendizajes[0]).toContain('Meta revisa y aprueba cada alta');
    expect(whatsapp.aprendizajes[1]).toBe(COMPLETAR);
    expect(JSON.stringify(whatsapp)).toContain('ferretería ficticia');
  });

  it('la peluquería carga el rol, el stack con NestJS por confirmar y 5 decisiones', () => {
    const peluqueria = getCaseBySlug('peluqueria-agente-ia')!;
    expect(peluqueria.arquitectura?.diagrama).toBe('peluqueria-agente');
    expect(peluqueria.metadatos.rol).toBe('Proyecto propio · diseño, backend, web y mobile');
    expect(peluqueria.metadatos.stack).toEqual(['TypeScript', `NestJS ${COMPLETAR}`, 'React', 'React Native (Expo)']);
    expect(peluqueria.solucion).toHaveLength(5);
    expect(peluqueria.aprendizajes).toEqual([COMPLETAR, COMPLETAR]);
  });

  // La plantilla corta (CaseDetail y CaseHeader) se conserva para casos futuros; sus tests usan un caso de prueba.
  it('ningún caso queda en variante corta', () => {
    expect(cortos).toEqual([]);
  });
});

describe('getSiguienteCaso', () => {
  it('recorre el ciclo completo A → Dallas → Plataforma → API → Carga de visitas → WhatsApp → peluquería → A', () => {
    const recorrido = [COMPLETOS[0]];
    for (let i = 0; i < COMPLETOS.length; i++) recorrido.push(getSiguienteCaso(recorrido.at(-1))!.slug);
    expect(recorrido).toEqual([...COMPLETOS, COMPLETOS[0]]);
  });

  it('sigue el orden de content.casos entre los casos completos', () => {
    expect(getSiguienteCaso('carga-masiva-productos')?.slug).toBe('dallas-note');
    expect(getSiguienteCaso('dallas-note')?.slug).toBe('plataforma-agentes-ia');
    expect(getSiguienteCaso('plataforma-agentes-ia')?.slug).toBe('carga-visitas-contactos');
  });

  it('el ciclo pasa por los casos en desarrollo: Carga de visitas → WhatsApp → peluquería', () => {
    expect(getSiguienteCaso('carga-visitas-contactos')?.slug).toBe('agente-whatsapp-ferreteria');
    expect(getSiguienteCaso('agente-whatsapp-ferreteria')?.slug).toBe('peluqueria-agente-ia');
  });

  it('es circular: el último caso completo apunta al primero', () => {
    expect(getSiguienteCaso('peluqueria-agente-ia')?.slug).toBe('carga-masiva-productos');
  });

  it('los slugs desconocidos no tienen siguiente', () => {
    expect(getSiguienteCaso('no-existe')).toBeUndefined();
    expect(getSiguienteCaso(undefined)).toBeUndefined();
  });

  it('nunca devuelve un caso corto', () => {
    for (const caso of content.casos) {
      const siguiente = getSiguienteCaso(caso.slug);
      if (siguiente) expect(siguiente.variante).toBe('completa');
    }
  });
});
