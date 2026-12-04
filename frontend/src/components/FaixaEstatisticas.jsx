import { Box, Typography } from '@mui/material';
import Painel from './Painel';
import { cores, fonteDisplay } from '../theme';

const linha = `1px solid ${cores.linha}`;

export default function FaixaEstatisticas({ itens, sx }) {
  return (
    <Painel
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: `repeat(${itens.length}, 1fr)` },
        overflow: 'hidden',
        ...sx,
      }}
    >
      {itens.map((item, i) => (
        <Box
          key={item.rotulo}
          sx={{
            px: { xs: 2, sm: 3 },
            py: { xs: 2, sm: 2.5 },
            borderLeft: { xs: i % 2 ? linha : 'none', md: i ? linha : 'none' },
            borderTop: { xs: i >= 2 ? linha : 'none', md: 'none' },
            gridColumn: { xs: itens.length % 2 && i === itens.length - 1 ? 'span 2' : 'auto', md: 'auto' },
          }}
        >
          <Typography variant="body2" color="text.secondary">
            {item.rotulo}
          </Typography>
          <Typography
            sx={{
              fontFamily: fonteDisplay,
              fontWeight: 700,
              fontSize: { xs: '1.75rem', sm: '2.125rem' },
              lineHeight: 1.1,
              mt: 0.5,
              color: item.cor || 'text.primary',
            }}
          >
            {item.valor}
          </Typography>
          {item.detalhe && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
              {item.detalhe}
            </Typography>
          )}
        </Box>
      ))}
    </Painel>
  );
}
