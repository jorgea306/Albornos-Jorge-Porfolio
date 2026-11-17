import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { content } from '../../content';
import { mostrarConTema } from '../../test/render';
import Trajectory from './Trajectory';

const { trayectoria } = content.inicio;
const [global, extrados] = trayectoria.empresas;

describe('Trajectory', () => {
  it('muestra la etiqueta, el h2 "Trayectoria" y la bajada dentro de la sección #trayectoria', () => {
    const { container } = mostrarConTema(<Trajectory />);
    expect(container.querySelector('section')).toHaveAttribute('id', 'trayectoria');
    expect(screen.getByText('04 / TRAYECTORIA')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Trayectoria' })).toBeInTheDocument();
    expect(screen.getByText(trayectoria.encabezado.bajada!)).toBeInTheDocument();
  });

  it('lista las empresas en una lista ordenada, de la más reciente (Global) a la más antigua (Extrados)', () => {
    mostrarConTema(<Trajectory />);
    const lista = screen.getAllByRole('list')[0];
    expect(lista.tagName).toBe('OL');
    const nombres = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(nombres).toEqual(['Global', 'Extrados Software Technology']);
    expect(within(lista).getByText(global.rubro)).toBeInTheDocument();
    expect(within(lista).getByText(extrados.periodo)).toBeInTheDocument();
  });

  it('muestra los cargos con su período, con el cargo actual como "Líder de Tecnología React"', () => {
    mostrarConTema(<Trajectory />);
    const cargos = screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent);
    expect(cargos).toEqual([
      'Desarrollador Backend y Agentes de IA',
      'Líder de Tecnología React',
      'Desarrollador Full Stack',
      trayectoria.rotulos.proyectos,
    ]);
    expect(screen.getByText('Enero de 2025 – marzo de 2026')).toBeInTheDocument();
    expect(screen.getByText('Febrero de 2022 – enero de 2025')).toBeInTheDocument();
  });

  it('cada cargo trae entre 3 y 4 logros y todos se muestran', () => {
    mostrarConTema(<Trajectory />);
    for (const cargo of trayectoria.empresas.flatMap((e) => e.cargos)) {
      expect(cargo.logros.length, cargo.titulo).toBeGreaterThanOrEqual(3);
      expect(cargo.logros.length, cargo.titulo).toBeLessThanOrEqual(4);
      for (const logro of cargo.logros) expect(screen.getByText(logro)).toBeInTheDocument();
    }
  });

  it('Extrados lista los 6 tipos de proyecto con rubro, rol y tecnología; Global no tiene proyectos', () => {
    mostrarConTema(<Trajectory />);
    expect(global.proyectos).toBeUndefined();
    expect(extrados.proyectos).toHaveLength(6);
    for (const { rubro, rol, tecnologia } of extrados.proyectos!) {
      // El detalle se repite entre proyectos ("Frontend · React"), así que se busca dentro de la fila del rubro.
      const fila = screen.getByText(rubro).closest('li') as HTMLElement;
      expect(fila).toHaveTextContent(`${rol} · ${tecnologia}`);
    }
  });

  it('muestra las tecnologías de cada empresa en una lista con nombre accesible', () => {
    mostrarConTema(<Trajectory />);
    const listas = screen.getAllByRole('list', { name: trayectoria.rotulos.stack });
    expect(listas).toHaveLength(2);
    expect(within(listas[0]).getAllByRole('listitem').map((li) => li.textContent)).toEqual(global.stack);
    expect(within(listas[1]).getAllByRole('listitem').map((li) => li.textContent)).toEqual(extrados.stack);
  });

  it('aclara que los clientes son confidenciales y no muestra capturas ni imágenes', () => {
    const { container } = mostrarConTema(<Trajectory />);
    expect(screen.getByText('Clientes confidenciales: sin nombres ni capturas.')).toBeInTheDocument();
    expect(container.querySelector('img')).toBeNull();
  });
});
