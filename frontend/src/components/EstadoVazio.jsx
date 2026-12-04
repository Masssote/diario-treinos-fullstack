import { Stack, Typography } from '@mui/material';
import Painel from './Painel';

export default function EstadoVazio({ titulo, descricao, acoes }) {
  return (
    <Painel sx={{ px: { xs: 3, sm: 6 }, py: { xs: 5, sm: 7 }, textAlign: 'center', borderStyle: 'dashed' }}>
      <Typography variant="h4" component="h2">
        {titulo}
      </Typography>
      {descricao && (
        <Typography color="text.secondary" sx={{ mt: 1, mx: 'auto', maxWidth: '52ch' }}>
          {descricao}
        </Typography>
      )}
      {acoes && (
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25} justifyContent="center" sx={{ mt: 3 }}>
          {acoes}
        </Stack>
      )}
    </Painel>
  );
}
