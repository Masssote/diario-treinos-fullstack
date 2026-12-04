import { Box, Typography } from '@mui/material';
import { cores, fonteDisplay } from '../theme';

export function LogoMarca({ tamanho = 30, claro = false }) {
  return (
    <Box component="svg" viewBox="0 0 32 32" sx={{ width: tamanho, height: tamanho, flexShrink: 0 }} aria-hidden>
      <rect width="32" height="32" rx="7" fill={claro ? '#FFFFFF' : cores.tinta} />
      <rect x="3" y="15" width="26" height="2" rx="1" fill={claro ? '#9AA4B2' : cores.linha} />
      <rect x="7" y="7" width="4" height="18" rx="1.5" fill={cores.vermelho} />
      <rect x="11.5" y="10" width="3" height="12" rx="1.2" fill={cores.azul} />
      <rect x="21" y="7" width="4" height="18" rx="1.5" fill={cores.vermelho} />
      <rect x="17.5" y="10" width="3" height="12" rx="1.2" fill={cores.azul} />
    </Box>
  );
}

export default function Logo({ claro = false, ocultarTextoNoMobile = false }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
      <LogoMarca claro={claro} />
      <Typography
        component="span"
        sx={{
          fontFamily: fonteDisplay,
          fontWeight: 700,
          fontSize: '1.35rem',
          lineHeight: 1,
          color: claro ? '#FFFFFF' : 'text.primary',
          display: ocultarTextoNoMobile ? { xs: 'none', sm: 'inline' } : 'inline',
        }}
      >
        Diário de Treinos
      </Typography>
    </Box>
  );
}
