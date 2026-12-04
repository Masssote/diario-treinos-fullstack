import { Box, Stack, Typography } from '@mui/material';

export default function CabecalhoPagina({ titulo, descricao, acoes, children }) {
  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      justifyContent="space-between"
      alignItems={{ xs: 'stretch', md: 'flex-end' }}
      spacing={2.5}
      sx={{ mb: { xs: 3, md: 4 } }}
    >
      <Box sx={{ minWidth: 0 }}>
        {children}
        <Typography variant="h2" component="h1" sx={{ fontSize: { xs: '2.25rem', md: '2.75rem' } }}>
          {titulo}
        </Typography>
        {descricao && (
          <Typography color="text.secondary" sx={{ mt: 1, maxWidth: '60ch' }}>
            {descricao}
          </Typography>
        )}
      </Box>
      {acoes && (
        <Stack direction="row" spacing={1.25} useFlexGap sx={{ flexShrink: 0, flexWrap: 'wrap' }}>
          {acoes}
        </Stack>
      )}
    </Stack>
  );
}
