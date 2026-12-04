import { useCallback, useEffect, useState } from 'react';
import { Container, Typography, Button, Stack, IconButton, Tooltip, Box, Link } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { treinoService } from '../services/treinoService';
import { exercicioService } from '../services/exercicioService';
import { extrairMensagemErro } from '../services/api';
import { useNotificacao } from '../context/NotificacaoContext';
import LoadingOverlay from '../components/LoadingOverlay';
import ErrorAlert from '../components/ErrorAlert';
import ExercicioFormDialog from '../components/ExercicioFormDialog';
import TreinoFormDialog from '../components/TreinoFormDialog';
import ConfirmDialog from '../components/ConfirmDialog';
import CabecalhoPagina from '../components/CabecalhoPagina';
import FaixaEstatisticas from '../components/FaixaEstatisticas';
import EstadoVazio from '../components/EstadoVazio';
import Painel from '../components/Painel';
import { corDoGrupo } from '../utils/grupos';
import { formatarDataLonga, formatarKg, formatarNumero } from '../utils/formatacao';
import { fonteDisplay } from '../theme';

const COLUNAS = { xs: '1fr auto', md: 'minmax(0, 1fr) 110px 120px 130px 120px' };

function LinhaExercicio({ exercicio, onEditar, onExcluir }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: COLUNAS,
        alignItems: 'center',
        columnGap: 2,
        rowGap: 0.5,
        px: { xs: 2, sm: 2.5 },
        py: 2,
        '&:not(:last-of-type)': { borderBottom: 1, borderColor: 'divider' },
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="subtitle1">{exercicio.nome}</Typography>
        {exercicio.observacoes && (
          <Typography variant="body2" color="text.secondary">
            {exercicio.observacoes}
          </Typography>
        )}
        <Typography variant="body2" color="text.secondary" sx={{ display: { md: 'none' }, mt: 0.5 }}>
          {exercicio.series} × {exercicio.repeticoes} com{' '}
          <Box component="strong" sx={{ color: 'text.primary' }}>
            {formatarKg(exercicio.cargaKg)}
          </Box>{' '}
          · volume {formatarKg(exercicio.volumeTotal)}
        </Typography>
      </Box>

      <Typography sx={{ display: { xs: 'none', md: 'block' } }}>
        {exercicio.series} × {exercicio.repeticoes}
      </Typography>
      <Typography
        sx={{
          display: { xs: 'none', md: 'block' },
          fontFamily: fonteDisplay,
          fontWeight: 700,
          fontSize: '1.375rem',
          textAlign: 'right',
        }}
      >
        {formatarKg(exercicio.cargaKg)}
      </Typography>
      <Typography color="text.secondary" sx={{ display: { xs: 'none', md: 'block' }, textAlign: 'right' }}>
        {formatarKg(exercicio.volumeTotal)}
      </Typography>

      <Stack direction="row" justifyContent="flex-end">
        <Tooltip title="Ver evolução">
          <IconButton
            component={RouterLink}
            to={`/evolucao?exercicio=${encodeURIComponent(exercicio.nome)}`}
            aria-label={`Ver evolução de ${exercicio.nome}`}
          >
            <ShowChartIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Editar">
          <IconButton onClick={() => onEditar(exercicio)} aria-label={`Editar ${exercicio.nome}`}>
            <EditOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Excluir">
          <IconButton
            onClick={() => onExcluir(exercicio)}
            aria-label={`Excluir ${exercicio.nome}`}
            sx={{ '&:hover': { color: 'error.main' } }}
          >
            <DeleteOutlineIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Stack>
    </Box>
  );
}

export default function TreinoDetalhesPage() {
  const { id } = useParams();
  const notificar = useNotificacao();

  const [treino, setTreino] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dialogExercicio, setDialogExercicio] = useState(false);
  const [dialogTreino, setDialogTreino] = useState(false);
  const [exercicioEditando, setExercicioEditando] = useState(null);
  const [exercicioExcluindo, setExercicioExcluindo] = useState(null);

  const carregarTreino = useCallback(async () => {
    setError('');
    try {
      setTreino(await treinoService.buscarPorId(id));
    } catch (err) {
      setTreino(null);
      setError(extrairMensagemErro(err, 'Não foi possível carregar o treino.'));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    setLoading(true);
    carregarTreino();
  }, [carregarTreino]);

  const abrirNovoExercicio = () => {
    setExercicioEditando(null);
    setDialogExercicio(true);
  };

  const handleSalvarExercicio = async (payload) => {
    try {
      if (exercicioEditando) {
        await exercicioService.atualizar(exercicioEditando.id, payload);
        notificar('Exercício atualizado.');
      } else {
        await exercicioService.criar(id, payload);
        notificar('Exercício adicionado.');
      }
    } catch (err) {
      throw new Error(extrairMensagemErro(err, 'Não foi possível salvar o exercício.'));
    }
    await carregarTreino();
  };

  const handleSalvarTreino = async (payload) => {
    try {
      await treinoService.atualizar(id, payload);
      notificar('Treino atualizado.');
    } catch (err) {
      throw new Error(extrairMensagemErro(err, 'Não foi possível salvar o treino.'));
    }
    await carregarTreino();
  };

  const handleExcluirExercicio = async () => {
    try {
      await exercicioService.deletar(exercicioExcluindo.id);
      notificar('Exercício excluído.');
      setExercicioExcluindo(null);
      await carregarTreino();
    } catch (err) {
      setExercicioExcluindo(null);
      setError(extrairMensagemErro(err, 'Não foi possível excluir o exercício.'));
    }
  };

  const voltar = (
    <Link
      component={RouterLink}
      to="/"
      underline="hover"
      color="text.secondary"
      sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, mb: 2, fontWeight: 600 }}
    >
      <ArrowBackIcon sx={{ fontSize: 18 }} />
      Meus treinos
    </Link>
  );

  if (loading) {
    return (
      <Container maxWidth="lg">
        <LoadingOverlay message="Carregando treino..." />
      </Container>
    );
  }

  if (!treino) {
    return (
      <Container maxWidth="lg">
        {voltar}
        <ErrorAlert message={error} />
        <EstadoVazio
          titulo="Treino indisponível"
          descricao="Ele pode ter sido excluído ou o endereço está incorreto."
          acoes={
            <Button component={RouterLink} to="/" variant="contained">
              Voltar para meus treinos
            </Button>
          }
        />
      </Container>
    );
  }

  const exercicios = treino.exercicios || [];
  const totalSeries = exercicios.reduce((acc, e) => acc + e.series, 0);
  const cor = corDoGrupo(treino.grupoMuscular);

  return (
    <Container maxWidth="lg">
      <CabecalhoPagina
        titulo={treino.titulo}
        descricao={treino.observacoes}
        acoes={
          <>
            <Button
              variant="outlined"
              color="inherit"
              startIcon={<EditOutlinedIcon />}
              onClick={() => setDialogTreino(true)}
              sx={{ borderColor: 'divider', bgcolor: 'background.paper' }}
            >
              Editar treino
            </Button>
            <Button variant="contained" startIcon={<AddIcon />} onClick={abrirNovoExercicio}>
              Adicionar exercício
            </Button>
          </>
        }
      >
        {voltar}
        <Stack direction="row" alignItems="center" spacing={1} useFlexGap sx={{ mb: 1, flexWrap: 'wrap', rowGap: 0.25 }}>
          <Box sx={{ width: 10, height: 10, borderRadius: '2px', bgcolor: cor }} />
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {treino.grupoMuscular}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {formatarDataLonga(treino.dataTreino)}
          </Typography>
        </Stack>
      </CabecalhoPagina>

      <ErrorAlert message={error} onClose={() => setError('')} />

      {exercicios.length === 0 ? (
        <EstadoVazio
          titulo="Nenhum exercício registrado"
          descricao="Adicione o que você fez neste treino: séries, repetições e a carga usada."
          acoes={
            <Button variant="contained" startIcon={<AddIcon />} onClick={abrirNovoExercicio}>
              Adicionar exercício
            </Button>
          }
        />
      ) : (
        <>
          <FaixaEstatisticas
            sx={{ mb: 3 }}
            itens={[
              { rotulo: 'Exercícios', valor: formatarNumero(exercicios.length) },
              { rotulo: 'Séries', valor: formatarNumero(totalSeries) },
              { rotulo: 'Volume do treino', valor: formatarKg(treino.volumeTotal) },
            ]}
          />

          <Painel sx={{ overflow: 'hidden' }}>
            <Box
              sx={{
                display: { xs: 'none', md: 'grid' },
                gridTemplateColumns: COLUNAS.md,
                columnGap: 2,
                px: 2.5,
                py: 1.25,
                bgcolor: '#F6F7F9',
                borderBottom: 1,
                borderColor: 'divider',
                color: 'text.secondary',
                typography: 'body2',
                fontWeight: 600,
              }}
            >
              <span>Exercício</span>
              <span>Séries × reps</span>
              <Box component="span" sx={{ textAlign: 'right' }}>
                Carga
              </Box>
              <Box component="span" sx={{ textAlign: 'right' }}>
                Volume
              </Box>
              <span />
            </Box>
            {exercicios.map((exercicio) => (
              <LinhaExercicio
                key={exercicio.id}
                exercicio={exercicio}
                onEditar={(ex) => {
                  setExercicioEditando(ex);
                  setDialogExercicio(true);
                }}
                onExcluir={setExercicioExcluindo}
              />
            ))}
          </Painel>
        </>
      )}

      <ExercicioFormDialog
        open={dialogExercicio}
        onClose={() => setDialogExercicio(false)}
        onSubmit={handleSalvarExercicio}
        initialData={exercicioEditando}
      />

      <TreinoFormDialog
        open={dialogTreino}
        onClose={() => setDialogTreino(false)}
        onSubmit={handleSalvarTreino}
        initialData={treino}
      />

      <ConfirmDialog
        aberto={Boolean(exercicioExcluindo)}
        titulo="Excluir exercício?"
        mensagem={exercicioExcluindo && `"${exercicioExcluindo.nome}" será removido deste treino.`}
        rotuloConfirmar="Excluir exercício"
        onConfirmar={handleExcluirExercicio}
        onFechar={() => setExercicioExcluindo(null)}
      />
    </Container>
  );
}
