import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
  CircularProgress,
  MenuItem,
  Box,
  useMediaQuery,
} from '@mui/material';
import ErrorAlert from './ErrorAlert';
import { GRUPOS_MUSCULARES, corDoGrupo } from '../utils/grupos';
import { hojeIso } from '../utils/formatacao';

const vazio = () => ({
  titulo: '',
  dataTreino: hojeIso(),
  grupoMuscular: GRUPOS_MUSCULARES[0],
  observacoes: '',
});

export default function TreinoFormDialog({ open, onClose, onSubmit, initialData }) {
  const [form, setForm] = useState(vazio);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const telaPequena = useMediaQuery((theme) => theme.breakpoints.down('sm'));

  useEffect(() => {
    if (!open) return;
    setError('');
    setForm(
      initialData
        ? {
            titulo: initialData.titulo || '',
            dataTreino: initialData.dataTreino || hojeIso(),
            grupoMuscular: initialData.grupoMuscular || GRUPOS_MUSCULARES[0],
            observacoes: initialData.observacoes || '',
          }
        : vazio()
    );
  }, [open, initialData]);

  const grupos = GRUPOS_MUSCULARES.includes(form.grupoMuscular)
    ? GRUPOS_MUSCULARES
    : [form.grupoMuscular, ...GRUPOS_MUSCULARES];

  const alterar = (campo) => (e) => setForm((atual) => ({ ...atual, [campo]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await onSubmit({
        ...form,
        titulo: form.titulo.trim(),
        observacoes: form.observacoes.trim(),
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Não foi possível salvar o treino.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={submitting ? undefined : onClose}
      fullWidth
      maxWidth="sm"
      fullScreen={telaPequena}
    >
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <DialogTitle>{initialData ? 'Editar treino' : 'Novo treino'}</DialogTitle>
        <DialogContent sx={{ flexGrow: 1 }}>
          <ErrorAlert message={error} onClose={() => setError('')} sx={{ mt: 1, mb: 0 }} />
          <Stack spacing={2.5} sx={{ pt: 2 }}>
            <TextField
              label="Título"
              placeholder="Treino A – Peito e tríceps"
              value={form.titulo}
              onChange={alterar('titulo')}
              required
              autoFocus
              fullWidth
              slotProps={{ htmlInput: { maxLength: 120 } }}
            />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                label="Data"
                type="date"
                value={form.dataTreino}
                onChange={alterar('dataTreino')}
                required
                fullWidth
                slotProps={{ inputLabel: { shrink: true } }}
              />
              <TextField
                select
                label="Grupo muscular"
                value={form.grupoMuscular}
                onChange={alterar('grupoMuscular')}
                required
                fullWidth
              >
                {grupos.map((grupo) => (
                  <MenuItem key={grupo} value={grupo}>
                    <Box
                      component="span"
                      sx={{ width: 10, height: 10, borderRadius: '2px', bgcolor: corDoGrupo(grupo), mr: 1.25, flexShrink: 0 }}
                    />
                    {grupo}
                  </MenuItem>
                ))}
              </TextField>
            </Stack>
            <TextField
              label="Observações"
              placeholder="Descanso de 90 s, foco na execução controlada"
              value={form.observacoes}
              onChange={alterar('observacoes')}
              multiline
              minRows={3}
              fullWidth
              slotProps={{ htmlInput: { maxLength: 500 } }}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={submitting} color="inherit">
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={submitting}
            startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : null}
          >
            {initialData ? 'Salvar alterações' : 'Criar treino'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
