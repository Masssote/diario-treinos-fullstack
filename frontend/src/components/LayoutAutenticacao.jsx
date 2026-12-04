import { Box, Typography } from '@mui/material';
import Logo from './Logo';
import BarraCarregada from './BarraCarregada';
import { cores, fonteDisplay } from '../theme';

export default function LayoutAutenticacao({ titulo, descricao, children }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1.1fr) minmax(420px, 1fr)' },
      }}
    >
      <Box
        sx={{
          bgcolor: cores.tinta,
          color: '#FFFFFF',
          px: { xs: 3, sm: 5, lg: 8 },
          py: { xs: 3, md: 6 },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: { xs: 2, md: 6 },
          overflow: 'hidden',
        }}
      >
        <Logo claro />
        <Box sx={{ display: { xs: 'none', md: 'block' } }}>
          <Typography
            component="p"
            sx={{
              fontFamily: fonteDisplay,
              fontWeight: 700,
              fontSize: { md: '3.25rem', lg: '4rem' },
              lineHeight: 0.95,
              letterSpacing: '-0.01em',
              maxWidth: '12ch',
            }}
          >
            Quanto você levantou no supino semana passada?
          </Typography>
          <BarraCarregada sx={{ mt: 6, maxWidth: 560 }} />
        </Box>
        <Typography sx={{ display: { xs: 'none', md: 'block' }, color: 'rgba(255,255,255,0.7)', maxWidth: '46ch' }}>
          Registre séries, repetições e carga de cada exercício e acompanhe sua progressão treino a treino.
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          px: { xs: 2, sm: 5 },
          py: { xs: 4, md: 6 },
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 400 }}>
          <Typography variant="h2" component="h1">
            {titulo}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1, mb: 4 }}>
            {descricao}
          </Typography>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
