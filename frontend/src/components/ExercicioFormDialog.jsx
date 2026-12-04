import { useEffect, useMemo, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
  CircularProgress,
  Autocomplete,
  InputAdornment,
  Typography,
  Box,
  useMediaQuery,
} from '@mui/material';
import ErrorAlert from './ErrorAlert';
import { exercicioService } from '../services/exercicioService';
import { formatarKg } from '../utils/formatacao';

const vazio = { nome: '', series: '4', repeticoes: '10', cargaKg: '', observacoes: '' };

export default function ExercicioFormDialog({ open, onClose, onSubmit, initialData }) {
  const [form, setForm] = useState(vazio);
  const [nomesSalvos, setNomesSalvos] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const telaPequena = useMediaQuery((theme) => theme.breakpoints.down('sm'));

  useEffect(() => {
    if (!open) return;
    setError('');
    setForm(
      initialData
        ? {
            nome: initialData.nome || '',
            series: String(initialData.series ?? 4),
            repeticoes: String(initialData.repeticoes ?? 10),
            cargaKg: String(initialData.cargaKg ?? ''),
            observacoes: initialData.observacoes || '',
          }
        : vazio
    );

    let ativo = true;
    exercicioService
      .listarNomes()
      .then((nomes) => ativo && setNomesSalvos(nomes))
      .catch(() => ativo && setNomesSalvos([]));
    return () => {
      ativo = false;
    };
  }, [open, initialData]);

  const alterar = (campo) => (e) => setForm((atual) => ({ ...atual, [campo]: e.target.value }));

  const volume = useMemo(() => {
    const total = Number(form.series) * Number(form.repeticoes) * Number(form.cargaKg);
    return Number.isFinite(total) && total > 0 ? total : 0;
  }, [form.series, form.repeticoes, form.cargaKg]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await onSubmit({
        nome: form.nome.trim(),
        series: Number(form.series),
        repeticoes: Number(form.repeticoes),
        cargaKg: Number(String(form.cargaKg).replace(',', '.')),
        observacoes: form.observacoes.trim(),
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Não foi possível salvar o exercício.');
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
        <DialogTitle>{initialData ? 'Editar exercício' : 'Adicionar exercício'}</DialogTitle>
        <DialogContent sx={{ flexGrow: 1 }}>
          <ErrorAlert message={error} onClose={() => setError('')} sx={{ mt: 1, mb: 0 }} />
          <Stack spacing={2.5} sx={{ pt: 2 }}>
            <Autocomplete
              freeSolo
              options={nomesSalvos}
              inputValue={form.nome}
              onInputChange={(_, valor) => setForm((atual) => ({ ...atual, nome: valor }))}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Exercício"
                  placeholder="Supino inclinado com halter"
                  helperText="Repita o mesmo nome nos próximos treinos para ver a evolução no gráfico."
                  required
                  autoFocus
                  inputProps={{ ...params.inputProps, maxLength: 120 }}
                />
              )}
            />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(3, 1fr)' }, gap: 2 }}>
              <TextField
                label="Séries"
                type="number"
                value={form.series}
                onChange={alterar('series')}
                required
                slotProps={{ htmlInput: { min: 1, max: 50, inputMode: 'numeric' } }}
              />
              <TextField
                label="Repetições"
                type="number"
                value={form.repeticoes}
                onChange={alterar('repeticoes')}
                required
                slotProps={{ htmlInput: { min: 1, max: 500, inputMode: 'numeric' } }}
              />
              <TextField
                label="Carga"
                type="number"
                value={form.cargaKg}
                onChange={alterar('cargaKg')}
                required
                sx={{ gridColumn: { xs: 'span 2', sm: 'auto' } }}
                slotProps={{
                  htmlInput: { min: 0, step: 0.25, inputMode: 'decimal' },
                  input: { endAdornment: <InputAdornment position="end">kg</InputAdornment> },
                }}
              />
            </Box>
            <Typography variant="body2" color="text.secondary" aria-live="polite">
              Volume (séries × repetições × carga):<strong>{formatarKg(volume)}</strong>
            </Typography>
            <TextField
              label="Observações"
              placeholder="Última série até a falha técnica"
              value={form.observacoes}
              onChange={alterar('observacoes')}
              multiline
              minRows={2}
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
            {initialData ? 'Salvar alterações' : 'Adicionar'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
