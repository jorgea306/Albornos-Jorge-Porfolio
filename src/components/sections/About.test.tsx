import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { content } from '../../content';
import { mostrarConTema } from '../../test/render';
import About from './About';

const { sobreMi } = content.inicio;
const fotoPendiente = { ...sobreMi.foto, pendiente: true };
const cvPendiente = { ...sobreMi.cv, pendiente: true };

describe('About', () => {
  it('muestra el encabezado, el título técnico y dos párrafos breves que nombran a Extrados y a Global', () => {
    mostrarConTema(<About />);
    expect(screen.getByText('05 / SOBRE MÍ')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Jorge Albornos' })).toBeInTheDocument();
    // El título aparece dos veces: como subtítulo de la sección y como primer estudio de la Formación.
    expect(screen.getAllByText('Técnico Superior en Desarrollo de Software')).toHaveLength(2);
    expect(sobreMi.parrafos).toHaveLength(2);
    for (const parrafo of sobreMi.parrafos) expect(screen.getByText(parrafo)).toBeInTheDocument();
    expect(sobreMi.parrafos.join(' ')).toContain('Extrados');
    expect(sobreMi.parrafos.join(' ')).toContain('Global');
    // La experiencia en Extrados terminó en marzo de 2026: no puede quedar en presente.
    expect(sobreMi.parrafos.join(' ')).not.toMatch(/En Extrados desarrollo/);
    expect(screen.queryByText(/experiencia/i)).not.toBeInTheDocument();
  });

  it('la bio es breve, apunta a la Trayectoria y no repite cargos ni fechas de cada empresa', () => {
    const bio = sobreMi.parrafos.join(' ');
    expect(bio).toContain('Trayectoria');
    expect(bio).not.toMatch(/Líder de Tecnología|Tech Lead|code reviews|marzo de 2026|septiembre de 2026/);
    expect(bio.length).toBeLessThan(450);
  });

  it('muestra la Formación con 4 estudios, cada uno con su institución, en una lista bajo un h3', () => {
    const { container } = mostrarConTema(<About />);
    const { formacion } = sobreMi;
    expect(screen.getByRole('heading', { level: 3, name: 'Formación' })).toBeInTheDocument();
    expect(formacion.items).toHaveLength(4);
    const lista = screen.getByRole('heading', { level: 3, name: 'Formación' }).nextElementSibling as HTMLElement;
    expect(lista.tagName).toBe('UL');
    const filas = within(lista).getAllByRole('listitem');
    expect(filas).toHaveLength(4);
    for (const [i, estudio] of formacion.items.entries()) {
      expect(filas[i]).toHaveTextContent(estudio.titulo);
      expect(filas[i]).toHaveTextContent(estudio.institucion);
    }
    expect(filas[0]).toHaveTextContent('2016–2019');
    expect(container.querySelectorAll('h2')).toHaveLength(1);
  });

  it('enlaza GitHub al perfil y LinkedIn a la URL de content.ts', () => {
    mostrarConTema(<About />);
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/jorgea306');
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', content.redes.linkedin.url);
  });

  it('sin foto ni CV: no hay imagen de retrato, ni botón de CV, y se ve el avatar con iniciales', () => {
    const { container } = mostrarConTema(<About foto={fotoPendiente} cv={cvPendiente} />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(container.querySelector('img')).toBeNull();
    expect(screen.queryByRole('link', { name: sobreMi.cv.texto })).not.toBeInTheDocument();
    expect(screen.getByText(content.navegacion.logo)).toHaveAttribute('aria-hidden', 'true');
  });

  it('con foto y CV: muestra la imagen con ancho y alto y el enlace de descarga', () => {
    const { container } = mostrarConTema(<About />);
    const imagen = screen.getByRole('img', { name: sobreMi.foto.alt });
    expect(imagen).toHaveAttribute('width', String(sobreMi.foto.ancho));
    expect(imagen).toHaveAttribute('height', String(sobreMi.foto.alto));
    expect(imagen).toHaveAttribute('src', `/${sobreMi.foto.archivo}`);
    const descarga = screen.getByRole('link', { name: sobreMi.cv.texto });
    expect(descarga).toHaveAttribute('href', `/${sobreMi.cv.archivo}`);
    expect(descarga).toHaveAttribute('download');
    expect(container.querySelectorAll('img')).toHaveLength(1);
  });

  it('incluye la tarjeta de Stack sin un h2 propio', () => {
    mostrarConTema(<About />);
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 3, name: content.inicio.stack.titulo })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Formación',
      content.inicio.stack.titulo,
    ]);
  });
});
