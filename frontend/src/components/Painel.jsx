import { Box } from '@mui/material';

export default function Painel({ sx, children, ...props }) {
  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        borderRadius: '10px',
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
}
