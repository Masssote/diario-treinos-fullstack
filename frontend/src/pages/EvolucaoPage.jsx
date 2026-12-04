import { useEffect, useMemo, useState } from 'react';
import {
  Container,
  Typography,
  Stack,
  ToggleButtonGroup,
  ToggleButton,
  Box,
  Button,
  Autocomplete,
  TextField,
  Link,
} from '@mui/material';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';
import { exercicioService } from '../services/exercicioService';
import { extrairMensagemErro } from '../services/api';
import LoadingOverlay from '../components/LoadingOverlay';
import ErrorAlert from '../components/ErrorAlert';
import EvolucaoCargaChart from '../components/EvolucaoCargaChart';
import CabecalhoPagina from '../components/CabecalhoPagina';
import FaixaEstatisticas from '../components/FaixaEstatisticas';
import EstadoVazio from '../components/EstadoVazio';
import Painel from '../components/Painel';
import { formatarData, formatarKg, formatarNumero, pluralizar } from '../utils/formatacao';
import { cores, fonteDisplay } from '../theme';

const COLUNAS = { xs: '1fr auto', sm: '110px minmax(0, 1fr) 110px 110px 130px' };

function resumir(dados) {
  if (dados.length === 0) return null;
  const inicial = dados[0].cargaKg;
  const atual = dados[dados.length - 1].cargaKg;
  const recorde = Math.max(...dados.map((d) => d.cargaKg));
  const variacao = inicial > 0 ? ((atual - inicial) / inicial) * 100 : null;
  return { inicial, atual, recorde, variacao };
}

function textoVariacao(variacao) {
  if (variacao === null) return '-';
  const valor = formatarNumero(Math.abs(variacao));
  if (variacao > 0) return `+${valor}%`;
  if (variacao < 0) return `−${valor}%`;
  return '0%';
}

export default function EvolucaoPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const exercicioSelecionado = searchParams.get('exercicio') || '';

  const [nomesExercicios, setNomesExercicios] = useState([]);
  const [metrica, setMetrica] = useState('cargaKg');
  const [dadosEvolucao, setDadosEvolucao] = useState([]);
  const [loadingNomes, setLoadingNomes] = useState(true);
  const [loadingGrafico, setLoadingGrafico] = useState(false);
  const [error, setError] = useState('');

  const selecionar = (nome, substituir = false) => {
    setSearchParams(nome ? { exercicio: nome } : {}, { replace: substituir });
  };

  useEffect(() => {
    let ativo = true;
    exercicioService
      .listarNomes()
      .then((lista) => {
        if (!ativo) return;
        setNomesExercicios(lista);
        const atual = new URLSearchParams(window.location.search).get('exercicio');
        if (lista.length > 0 && !lista.includes(atual)) {
          setSearchParams({ exercicio: lista[0] }, { replace: true });
        }
      })
      .catch((err) => ativo && setError(extrairMensagemErro(err, 'Não foi possível carregar seus exercícios.')))
      .finally(() => ativo && setLoadingNomes(false));
    return () => {
      ativo = false;
    };
  }, [setSearchParams]);

  useEffect(() => {
    if (!exercicioSelecionado) {
      setDadosEvolucao([]);
      return undefined;
    }
    let ativo = true;
    setLoadingGrafico(true);
    setError('');
    exercicioService
      .buscarEvolucao(exercicioSelecionado)
      .then((dados) => ativo && setDadosEvolucao(dados))
      .catch((err) => {
        if (!ativo) return;
        setDadosEvolucao([]);
        setError(extrairMensagemErro(err, 'Não foi possível carregar a evolução deste exercício.'));
      })
      .finally(() => ativo && setLoadingGrafico(false));
    return () => {
      ativo = false;
    };
  }, [exercicioSelecionado]);

  const resumo = useMemo(() => resumir(dadosEvolucao), [dadosEvolucao]);
  const sessoes = useMemo(() => [...dadosEvolucao].reverse(), [dadosEvolucao]);

  return (
    <Container maxWidth="lg">
      <CabecalhoPagina
        titulo="Evolução de carga"
        descricao="Escolha um exercício para ver como a carga e o volume mudaram de um treino para o outro."
      />

      <ErrorAlert message={error} onClose={() => setError('')} />

      {loadingNomes ? (
        <LoadingOverlay message="Carregando exercícios..." />
      ) : nomesExercicios.length === 0 ? (
        !error && (
          <EstadoVazio
            titulo="Ainda não há o que comparar"
            descricao="Registre o mesmo exercício em pelo menos dois treinos e a progressão aparece aqui."
            acoes={
              <Button component={RouterLink} to="/" variant="contained">
                Ir para meus treinos
              </Button>
            }
          />
        )
      ) : (
        <>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            justifyContent="space-between"
            alignItems={{ xs: 'stretch', sm: 'center' }}
            sx={{ mb: 3 }}
          >
            <Autocomplete
              options={nomesExercicios}
              value={nomesExercicios.includes(exercicioSelecionado) ? exercicioSelecionado : null}
              onChange={(_, nome) => nome && selecionar(nome)}
              disableClearable
              sx={{ width: { xs: '100%', sm: 340 } }}
              renderInput={(params) => <TextField {...params} label="Exercício" />}
            />
            <ToggleButtonGroup
              value={metrica}
              exclusive
              onChange={(_, nova) => nova && setMetrica(nova)}
              aria-label="Métrica do gráfico"
              sx={{ bgcolor: 'background.paper', alignSelf: { xs: 'flex-start', sm: 'auto' } }}
            >
              <ToggleButton value="cargaKg">Carga</ToggleButton>
              <ToggleButton value="volumeTotal">Volume</ToggleButton>
            </ToggleButtonGroup>
          </Stack>

          {loadingGrafico ? (
            <LoadingOverlay message="Montando o gráfico..." />
          ) : (
            resumo && (
              <>
                <FaixaEstatisticas
                  sx={{ mb: 3 }}
                  itens={[
                    { rotulo: 'Primeira carga', valor: formatarKg(resumo.inicial), detalhe: formatarData(dadosEvolucao[0].dataTreino) },
                    {
                      rotulo: 'Carga atual',
                      valor: formatarKg(resumo.atual),
                      detalhe: formatarData(dadosEvolucao[dadosEvolucao.length - 1].dataTreino),
                    },
                    { rotulo: 'Recorde pessoal', valor: formatarKg(resumo.recorde), cor: cores.vermelho },
                    {
                      rotulo: 'Progressão',
                      valor: textoVariacao(resumo.variacao),
                      cor: resumo.variacao > 0 ? cores.verde : resumo.variacao < 0 ? cores.vermelho : undefined,
                      detalhe: pluralizar(dadosEvolucao.length, 'sessão', 'sessões'),
                    },
                  ]}
                />

                <Painel sx={{ p: { xs: 2, sm: 3 }, mb: 3 }}>
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    justifyContent="space-between"
                    alignItems={{ xs: 'flex-start', sm: 'baseline' }}
                    spacing={0.5}
                    sx={{ mb: 2 }}
                  >
                    <Typography variant="h4" component="h2">
                      {exercicioSelecionado}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {metrica === 'cargaKg' ? 'Carga por sessão, em kg' : 'Séries × repetições × carga, em kg'}
                    </Typography>
                  </Stack>
                  {dadosEvolucao.length < 2 && (
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      Só há uma sessão deste exercício. Registre-o em outro treino para ver a linha de progressão.
                    </Typography>
                  )}
                  <EvolucaoCargaChart dados={dadosEvolucao} metrica={metrica} />
                </Painel>

                <Typography variant="h5" component="h2" sx={{ mb: 1.25, px: 0.5 }}>
                  Sessões
                </Typography>
                <Painel sx={{ overflow: 'hidden' }}>
                  <Box
                    sx={{
                      display: { xs: 'none', sm: 'grid' },
                      gridTemplateColumns: COLUNAS.sm,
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
                    <span>Data</span>
                    <span>Treino</span>
                    <span>Séries × reps</span>
                    <Box component="span" sx={{ textAlign: 'right' }}>
                      Carga
                    </Box>
                    <Box component="span" sx={{ textAlign: 'right' }}>
                      Volume
                    </Box>
                  </Box>
                  {sessoes.map((item) => {
                    const ehRecorde = item.cargaKg === resumo.recorde;
                    return (
                      <Box
                        key={item.exercicioId}
                        sx={{
                          display: 'grid',
                          gridTemplateColumns: COLUNAS,
                          columnGap: 2,
                          alignItems: 'center',
                          px: { xs: 2, sm: 2.5 },
                          py: 1.5,
                          '&:not(:last-of-type)': { borderBottom: 1, borderColor: 'divider' },
                        }}
                      >
                        <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
                          {formatarData(item.dataTreino)}
                        </Typography>
                        <Box sx={{ minWidth: 0 }}>
                          <Link
                            component={RouterLink}
                            to={`/treinos/${item.treinoId}`}
                            color="text.primary"
                            underline="hover"
                            sx={{ fontWeight: 600, display: 'block' }}
                            noWrap
                          >
                            {item.treinoTitulo}
                          </Link>
                          <Typography variant="body2" color="text.secondary" sx={{ display: { sm: 'none' } }}>
                            {formatarData(item.dataTreino)} · {item.series} × {item.repeticoes} · volume {formatarKg(item.volumeTotal)}
                          </Typography>
                        </Box>
                        <Typography sx={{ display: { xs: 'none', sm: 'block' } }}>
                          {item.series} × {item.repeticoes}
                        </Typography>
                        <Typography
                          sx={{
                            fontFamily: fonteDisplay,
                            fontWeight: 700,
                            fontSize: '1.25rem',
                            textAlign: 'right',
                            color: ehRecorde ? cores.vermelho : 'text.primary',
                          }}
                        >
                          {formatarKg(item.cargaKg)}
                        </Typography>
                        <Typography color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'right' }}>
                          {formatarKg(item.volumeTotal)}
                        </Typography>
                      </Box>
                    );
                  })}
                </Painel>
              </>
            )
          )}
        </>
      )}
    </Container>
  );
}
