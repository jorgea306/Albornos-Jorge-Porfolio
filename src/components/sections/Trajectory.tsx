import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { content } from '../../content';
import type { EmpresaTrayectoria } from '../../content.types';
import { FUENTE_MONO } from '../../theme';
import SectionBlock from './SectionBlock';

const { trayectoria } = content.inicio;
const { rotulos } = trayectoria;

// Medidas del marcador de la línea de tiempo: la línea mide 2 px y el punto 14 px, centrado sobre ella.
const GROSOR_LINEA = 2;
const DIAMETRO_PUNTO = 14;

// Período en tipografía monoespaciada, igual que las etiquetas de sección.
function Periodo({ texto }: { texto: string }) {
  return (
    <Typography component="p" color="text.secondary" sx={{ fontFamily: FUENTE_MONO, fontSize: '0.8125rem' }}>
      {texto}
    </Typography>
  );
}

// Una empresa: encabezado, sus cargos con viñetas de logros, los tipos de proyecto (si los hay) y las tecnologías.
function Empresa({ empresa }: { empresa: EmpresaTrayectoria }) {
  return (
    <Card variant="outlined" sx={{ p: { xs: 2.5, md: 3 } }}>
      <Typography variant="h4" component="h3" sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' } }}>
        {empresa.nombre}
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 0.5 }}>
        {empresa.rubro}
      </Typography>
      <Periodo texto={empresa.periodo} />

      <Box component="ul" sx={{ display: 'grid', gap: 3, listStyle: 'none', m: 0, mt: 3, p: 0 }}>
        {empresa.cargos.map((cargo) => (
          <Box component="li" key={cargo.titulo}>
            <Typography variant="h6" component="h4">
              {cargo.titulo}
            </Typography>
            <Periodo texto={cargo.periodo} />
            <Box component="ul" sx={{ display: 'grid', gap: 1, m: 0, mt: 1.5, pl: 2.5 }}>
              {cargo.logros.map((logro) => (
                <Typography key={logro} component="li" sx={{ maxWidth: '70ch' }}>
                  {logro}
                </Typography>
              ))}
            </Box>
          </Box>
        ))}
      </Box>

      {empresa.proyectos && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" component="h4">
            {rotulos.proyectos}
          </Typography>
          <Box component="ul" sx={{ display: 'grid', gap: 1.5, listStyle: 'none', m: 0, mt: 1.5, p: 0 }}>
            {empresa.proyectos.map((proyecto) => (
              <Box component="li" key={proyecto.rubro}>
                <Typography>{proyecto.rubro}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {[proyecto.rol, proyecto.tecnologia].join(' · ')}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      )}

      <Box
        component="ul"
        aria-label={rotulos.stack}
        sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, listStyle: 'none', m: 0, mt: 3, p: 0 }}
      >
        {empresa.stack.map((tecnologia) => (
          <li key={tecnologia}>
            <Chip label={tecnologia} variant="outlined" />
          </li>
        ))}
      </Box>
    </Card>
  );
}

// Línea de tiempo vertical: una lista ordenada de empresas, de la más reciente a la más antigua. Funciona sin JavaScript:
// la línea y los puntos son bordes y pseudoelementos decorativos, y el orden lo da la propia lista. En celular la
// línea queda pegada al borde izquierdo y la tarjeta ocupa el resto del ancho.
export default function Trajectory() {
  const { encabezado, empresas } = trayectoria;
  return (
    <SectionBlock
      id={trayectoria.id}
      titulo={encabezado.titulo}
      etiqueta={encabezado.etiqueta}
      bajada={encabezado.bajada}
    >
      <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {empresas.map((empresa, indice) => (
          <Box
            component="li"
            key={empresa.nombre}
            sx={{
              position: 'relative',
              pl: { xs: 2.5, sm: 4 },
              // El espacio entre empresas es padding y no `gap`, así la línea sigue sin cortes de una a otra.
              pb: indice === empresas.length - 1 ? 0 : 4,
              ml: `${DIAMETRO_PUNTO / 2}px`,
              borderLeft: `${GROSOR_LINEA}px solid`,
              // El último punto cierra la línea: su borde existe (para alinear el punto) pero no se ve.
              borderColor: indice === empresas.length - 1 ? 'transparent' : 'text.secondary',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 28,
                left: -(DIAMETRO_PUNTO / 2) - GROSOR_LINEA / 2,
                width: DIAMETRO_PUNTO,
                height: DIAMETRO_PUNTO,
                boxSizing: 'border-box',
                borderRadius: '50%',
                border: `${GROSOR_LINEA}px solid`,
                borderColor: 'text.primary',
                bgcolor: 'primary.main',
              },
            }}
          >
            <Empresa empresa={empresa} />
          </Box>
        ))}
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
        {rotulos.confidencial}
      </Typography>
    </SectionBlock>
  );
}
