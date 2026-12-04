import { Alert } from '@mui/material';

export default function ErrorAlert({ message, onClose, sx }) {
  if (!message) return null;

  return (
    <Alert severity="error" onClose={onClose} sx={{ mb: 3, ...sx }}>
      {message}
    </Alert>
  );
}
