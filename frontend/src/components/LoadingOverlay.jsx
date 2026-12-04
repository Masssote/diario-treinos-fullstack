import { Box, CircularProgress, Typography } from '@mui/material';

export default function LoadingOverlay({ message = 'Carregando...' }) {
  return (
    <Box
      role="status"
      sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 10, gap: 2 }}
    >
      <CircularProgress size={32} thickness={5} color="secondary" />
      <Typography variant="body2" color="text.secondary">
        {message}
      </Typography>
    </Box>
  );
}
