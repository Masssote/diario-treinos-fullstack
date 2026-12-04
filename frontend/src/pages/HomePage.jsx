import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Container,
  Typography,
  Button,
  Stack,
  TextField,
  IconButton,
  Box,
  InputAdornment,
  Tooltip,
  CircularProgress,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import { Link as RouterLink } from 'react-router-dom';
import { treinoService } from '../services/treinoService';
import { extrairMensagemErro } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNotificacao } from '../context/NotificacaoContext';
import LoadingOverlay from '../components/LoadingOverlay';
import ErrorAlert from '../components/ErrorAlert';
import TreinoFormDialog from '../components/TreinoFormDialog';
import ConfirmDialog from '../components/ConfirmDialog';
import CabecalhoPagina from '../components/CabecalhoPagina';
import FaixaEstatisticas from '../components/FaixaEstatisticas';
import EstadoVazio from '../components/EstadoVazio';
import Painel from '../components/Painel';
import { corDoGrupo } from '../utils/grupos';
import { formatarKg, formatarMesAno, formatarNumero, partesData, pluralizar } from '../utils/formatacao';
import { cores, fonteDisplay } from '../theme';

const normalizar = (texto = '') =>
  texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

function LinhaTreino({ treino, onEditar, onExcluir }) {
  const { dia, semana } = partesData(treino.dataTreino);
  const cor = corDoGrupo(treino.grupoMuscular);

  return (
    <Box
      sx={{
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: { xs: '56px 1fr auto', md: '64px 1fr 120px 130px auto' },
        alignItems: 'center',
        columnGap: { xs: 1.5, md: 2.5 },
        px: { xs: 1.5, sm: 2.5 },
        py: 2,
        '&:not(:last-of-type)': { borderBottom: 1, borderColor: 'divider' },
        '&:hover': { bgcolor: '#F6F7F9' },
        '&:focus-within': { bgcolor: '#F6F7F9' },
      }}
    >
      <Box sx={{ borderLeft: `4px solid ${cor}`, pl: 1.25 }}>
        <Typography sx={{ fontFamily: fonteDisplay, fontWeight: 700, fontSize: '1.75rem', lineHeight: 1 }}>
          {dia}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.2 }}>
          {semana}
        </Typography>
      </Box>

      <Box sx={{ minWidth: 0 }}>
        <Typography
          component={RouterLink}
          to={`/treinos/${treino.id}`}
          variant="subtitle1"
          sx={{
            color: 'text.primary',
            textDecoration: 'none',
            display: 'block',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            '&::after': { content: '""', position: 'absolute', inset: 0 },
            '&:focus-visible': { outline: 'none' },
            '&:focus-visible::after': { outline: `2px solid ${cores.azul}`, outlineOffset: -2, borderRadius: '8px' },
          }}
        >
          {treino.titulo}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          {treino.grupoMuscular}
          <Box component="span" sx={{ display: { md: 'none' } }}>
            {' · '}
            {pluralizar(treino.totalExercicios || 0, 'exercício', 'exercícios')}
          </Box>
          {treino.observacoes && (
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
              {' · '}
              {treino.observacoes}
            </Box>
          )}
        </Typography>
      </Box>

      <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', md: 'block' } }}>
        {pluralizar(treino.totalExercicios || 0, 'exercício', 'exercícios')}
      </Typography>

      <Box sx={{ display: { xs: 'none', md: 'block' }, textAlign: 'right' }}>
        <Typography sx={{ fontFamily: fonteDisplay, fontWeight: 600, fontSize: '1.25rem', lineHeight: 1.1 }}>
          {formatarKg(treino.volumeTotal)}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          volume
        </Typography>
      </Box>

      <Stack direction="row" sx={{ position: 'relative', zIndex: 1 }}>
        <Tooltip title="Editar treino">
          <IconButton onClick={() => onEditar(treino)} aria-label={`Editar ${treino.titulo}`}>
            <EditOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Excluir treino">
          <IconButton
            onClick={() => onExcluir(treino)}
            aria-label={`Excluir ${treino.titulo}`}
            sx={{ '&:hover': { color: 'error.main' } }}
          >
            <DeleteOutlineIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Stack>
    </Box>
  );
}

export default function HomePage() {
  const [treinos, setTreinos] = useState([]);
  const [busca, setBusca] = useState('');
  const [loading, setLoading] = useState(true);
  const [demoLoading, setDemoLoading] = useState(false);
  const [error, setError] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [treinoEditando, setTreinoEditando] = useState(null);
  const [treinoExcluindo, setTreinoExcluindo] = useState(null);

  const { user } = useAuth();
  const notificar = useNotificacao();

  const carregarTreinos = useCallback(async () => {
    setError('');
    try {
      setTreinos(await treinoService.listar());
    } catch (err) {
      setError(extrairMensagemErro(err, 'Não foi possível carregar seus treinos.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    carregarTreinos();
  }, [carregarTreinos]);

  const abrirNovo = () => {
    setTreinoEditando(null);
    setDialogOpen(true);
  };

  const abrirEdicao = (treino) => {
    setTreinoEditando(treino);
    setDialogOpen(true);
  };

  const handleSalvarTreino = async (payload) => {
    try {
      if (treinoEditando) {
        await treinoService.atualizar(treinoEditando.id, payload);
        notificar('Treino atualizado.');
      } else {
        await treinoService.criar(payload);
        notificar('Treino criado.');
      }
    } catch (err) {
      throw new Error(extrairMensagemErro(err, 'Não foi possível salvar o treino.'));
    }
    await carregarTreinos();
  };

  const handleExcluirTreino = async () => {
    try {
      await treinoService.deletar(treinoExcluindo.id);
      notificar('Treino excluído.');
      setTreinoExcluindo(null);
      await carregarTreinos();
    } catch (err) {
      setTreinoExcluindo(null);
      setError(extrairMensagemErro(err, 'Não foi possível excluir o treino.'));
    }
  };

  const handleGerarDemo = async () => {
    setDemoLoading(true);
    setError('');
    try {
      await treinoService.gerarDemonstracao();
      notificar('4 treinos de exemplo adicionados. Veja o progresso na aba Evolução.');
      await carregarTreinos();
    } catch (err) {
      setError(extrairMensagemErro(err, 'Não foi possível gerar os treinos de exemplo.'));
    } finally {
      setDemoLoading(false);
    }
  };

  const filtrados = useMemo(() => {
    const termo = normalizar(busca.trim());
    const lista = termo
      ? treinos.filter((t) => normalizar(`${t.titulo} ${t.grupoMuscular} ${t.observacoes || ''}`).includes(termo))
      : treinos;
    return [...lista].sort((a, b) => b.dataTreino.localeCompare(a.dataTreino) || b.id - a.id);
  }, [treinos, busca]);

  const porMes = useMemo(() => {
    const grupos = [];
    filtrados.forEach((treino) => {
      const chave = treino.dataTreino.slice(0, 7);
      const ultimo = grupos[grupos.length - 1];
      if (ultimo?.chave === chave) ultimo.itens.push(treino);
      else grupos.push({ chave, rotulo: formatarMesAno(treino.dataTreino), itens: [treino] });
    });
    return grupos;
  }, [filtrados]);

  const totalExercicios = treinos.reduce((acc, t) => acc + (t.totalExercicios || 0), 0);
  const volumeTotal = treinos.reduce((acc, t) => acc + (t.volumeTotal || 0), 0);
  const primeiroNome = user?.nome?.trim().split(/\s+/)[0];

  const botaoDemo = (
    <Button
      variant="outlined"
      color="inherit"
      onClick={handleGerarDemo}
      disabled={demoLoading}
      startIcon={demoLoading ? <CircularProgress size={16} color="inherit" /> : null}
      sx={{ borderColor: 'divider', bgcolor: 'background.paper' }}
    >
      Gerar treinos de exemplo
    </Button>
  );

  const botaoNovo = (
    <Button variant="contained" startIcon={<AddIcon />} onClick={abrirNovo}>
      Novo treino
    </Button>
  );

  return (
    <Container maxWidth="lg">
      <CabecalhoPagina
        titulo={primeiroNome ? `Treinos de ${primeiroNome}` : 'Meus treinos'}
        descricao="Seu diário em ordem cronológica. Abra um treino para registrar os exercícios."
        acoes={
          treinos.length > 0 && (
            <>
              {botaoDemo}
              {botaoNovo}
            </>
          )
        }
      />

      <ErrorAlert message={error} onClose={() => setError('')} />

      {loading ? (
        <LoadingOverlay message="Carregando seus treinos..." />
      ) : treinos.length === 0 ? (
        !error && (
          <EstadoVazio
            titulo="Seu diário está vazio"
            descricao="Crie o primeiro treino e adicione os exercícios com séries, repetições e carga. Para conhecer o app, gere quatro semanas de exemplo."
            acoes={
              <>
                {botaoNovo}
                {botaoDemo}
              </>
            }
          />
        )
      ) : (
        <>
          <FaixaEstatisticas
            sx={{ mb: 4 }}
            itens={[
              { rotulo: 'Treinos registrados', valor: formatarNumero(treinos.length) },
              { rotulo: 'Exercícios', valor: formatarNumero(totalExercicios) },
              { rotulo: 'Volume acumulado', valor: formatarKg(volumeTotal) },
            ]}
          />

          <TextField
            placeholder="Buscar por título, grupo muscular ou observação"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            fullWidth
            sx={{ mb: 4 }}
            slotProps={{
              htmlInput: { 'aria-label': 'Buscar treinos' },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
                endAdornment: busca && (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={() => setBusca('')} aria-label="Limpar busca">
                      <ClearIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          {porMes.length === 0 ? (
            <EstadoVazio
              titulo="Nenhum treino encontrado"
              descricao={`Nada corresponde a "${busca.trim()}". Tente outro termo.`}
              acoes={
                <Button variant="outlined" color="inherit" onClick={() => setBusca('')}>
                  Limpar busca
                </Button>
              }
            />
          ) : (
            <Stack spacing={4}>
              {porMes.map((mes) => (
                <Box component="section" key={mes.chave} aria-label={mes.rotulo}>
                  <Stack direction="row" alignItems="baseline" justifyContent="space-between" sx={{ mb: 1.25, px: 0.5 }}>
                    <Typography variant="h5" component="h2">
                      {mes.rotulo}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {pluralizar(mes.itens.length, 'treino', 'treinos')}
                    </Typography>
                  </Stack>
                  <Painel sx={{ overflow: 'hidden' }}>
                    {mes.itens.map((treino) => (
                      <LinhaTreino
                        key={treino.id}
                        treino={treino}
                        onEditar={abrirEdicao}
                        onExcluir={setTreinoExcluindo}
                      />
                    ))}
                  </Painel>
                </Box>
              ))}
            </Stack>
          )}
        </>
      )}

      <TreinoFormDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleSalvarTreino}
        initialData={treinoEditando}
      />

      <ConfirmDialog
        aberto={Boolean(treinoExcluindo)}
        titulo="Excluir treino?"
        mensagem={
          treinoExcluindo &&
          `"${treinoExcluindo.titulo}" e ${pluralizar(treinoExcluindo.totalExercicios || 0, 'exercício', 'exercícios')} serão apagados. Essa ação não pode ser desfeita.`
        }
        rotuloConfirmar="Excluir treino"
        onConfirmar={handleExcluirTreino}
        onFechar={() => setTreinoExcluindo(null)}
      />
    </Container>
  );
}
