import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  CircularProgress,
} from '@mui/material';

export default function ConfirmDialog({ aberto, titulo, mensagem, rotuloConfirmar = 'Excluir', onConfirmar, onFechar }) {
  const [processando, setProcessando] = useState(false);

  const confirmar = async () => {
    setProcessando(true);
    try {
      await onConfirmar();
    } finally {
      setProcessando(false);
    }
  };

  return (
    <Dialog open={aberto} onClose={processando ? undefined : onFechar} maxWidth="xs" fullWidth>
      <DialogTitle>{titulo}</DialogTitle>
      <DialogContent>
        <DialogContentText>{mensagem}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onFechar} disabled={processando} color="inherit">
          Cancelar
        </Button>
        <Button
          onClick={confirmar}
          variant="contained"
          color="error"
          disabled={processando}
          startIcon={processando ? <CircularProgress size={16} color="inherit" /> : null}
        >
          {rotuloConfirmar}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
