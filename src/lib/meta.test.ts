import { describe, expect, it } from 'vitest';
import { metaPagina } from './meta';

describe('metaPagina', () => {
  it('publica og:image con la dirección completa del sitio', () => {
    const etiquetas = metaPagina({ titulo: 'T', descripcion: 'D', imagen: '/og/general.png' });
    expect(etiquetas).toContainEqual({
      property: 'og:image',
      content: 'https://jorge-albornos.vercel.app/og/general.png',
    });
  });
});
