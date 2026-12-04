import { Box } from '@mui/material';
import { cores } from '../theme';

const ANILHAS = [
  { cor: cores.vermelho, largura: 22, altura: 150 },
  { cor: cores.vermelho, largura: 22, altura: 150 },
  { cor: cores.azul, largura: 20, altura: 132 },
  { cor: cores.amarelo, largura: 17, altura: 112 },
  { cor: cores.verde, largura: 14, altura: 92 },
  { cor: '#F2F4F7', largura: 10, altura: 64 },
];

const ESPACO = 3;
const LARGURA = 560;
const COLAR_ESQ = 140;
const COLAR_DIR = LARGURA - COLAR_ESQ;

function Lado({ inicio, espelhado }) {
  let x = inicio;
  return ANILHAS.map((anilha, i) => {
    const posicao = espelhado ? x - anilha.largura : x;
    x = espelhado ? x - anilha.largura - ESPACO : x + anilha.largura + ESPACO;
    return (
      <rect
        key={i}
        x={posicao}
        y={90 - anilha.altura / 2}
        width={anilha.largura}
        height={anilha.altura}
        rx={3}
        fill={anilha.cor}
      />
    );
  });
}

export default function BarraCarregada({ sx }) {
  return (
    <Box
      component="svg"
      viewBox={`0 0 ${LARGURA} 180`}
      aria-hidden
      sx={{ width: '100%', height: 'auto', display: 'block', ...sx }}
    >
      <rect x="0" y="86" width={LARGURA} height="8" rx="4" fill="#9AA4B2" />
      <rect x={COLAR_ESQ - 6} y="78" width="6" height="24" rx="2" fill="#C5CCD6" />
      <rect x={COLAR_DIR} y="78" width="6" height="24" rx="2" fill="#C5CCD6" />
      <Lado inicio={COLAR_ESQ - 6 - ESPACO} espelhado />
      <Lado inicio={COLAR_DIR + 6 + ESPACO} />
    </Box>
  );
}
