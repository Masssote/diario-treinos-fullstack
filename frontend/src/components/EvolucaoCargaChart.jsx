import { Box, Typography } from '@mui/material';
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { cores, fonteDisplay } from '../theme';
import { formatarData, formatarKg, formatarNumero, paraData } from '../utils/formatacao';

const COR_METRICA = { cargaKg: cores.azul, volumeTotal: cores.tinta };

function DicaGrafico({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;

  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        borderRadius: '8px',
        boxShadow: '0 8px 24px rgba(21, 35, 63, 0.12)',
        px: 1.75,
        py: 1.25,
        minWidth: 190,
      }}
    >
      <Typography variant="body2" color="text.secondary">
        {formatarData(item.dataTreino)}
      </Typography>
      <Typography variant="subtitle2" sx={{ mb: 0.75 }}>
        {item.treinoTitulo}
      </Typography>
      <Typography sx={{ fontFamily: fonteDisplay, fontWeight: 700, fontSize: '1.5rem', lineHeight: 1.1 }}>
        {formatarKg(item.cargaKg)}
        {item.recorde && (
          <Box component="span" sx={{ color: cores.vermelho, fontSize: '1rem', ml: 1 }}>
            recorde
          </Box>
        )}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {item.series} × {item.repeticoes} · volume {formatarKg(item.volumeTotal)}
      </Typography>
    </Box>
  );
}

function Ponto({ cx, cy, payload, cor }) {
  if (cx == null || cy == null) return null;
  if (payload.recorde) {
    return <circle cx={cx} cy={cy} r={6} fill={cores.vermelho} stroke="#FFFFFF" strokeWidth={2} />;
  }
  return <circle cx={cx} cy={cy} r={4} fill="#FFFFFF" stroke={cor} strokeWidth={2} />;
}

export default function EvolucaoCargaChart({ dados, metrica = 'cargaKg' }) {
  const recorde = Math.max(...dados.map((d) => d.cargaKg));
  const pontos = dados.map((d) => ({
    ...d,
    rotulo: paraData(d.dataTreino)?.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }).replace('.', ''),
    recorde: d.cargaKg === recorde,
  }));
  const cor = COR_METRICA[metrica];

  return (
    <Box sx={{ width: '100%', height: { xs: 260, sm: 340 } }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={pontos} margin={{ top: 16, right: 12, left: 0, bottom: 4 }}>
          <defs>
            <linearGradient id="preenchimentoEvolucao" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={cor} stopOpacity={0.18} />
              <stop offset="100%" stopColor={cor} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={cores.linha} strokeDasharray="2 4" vertical={false} />
          <XAxis
            dataKey="rotulo"
            tickLine={false}
            axisLine={{ stroke: cores.linha }}
            tick={{ fill: cores.tintaSuave, fontSize: 12 }}
            tickMargin={8}
          />
          <YAxis
            width={56}
            tickLine={false}
            axisLine={false}
            tick={{ fill: cores.tintaSuave, fontSize: 12 }}
            tickFormatter={(v) => formatarNumero(v)}
            domain={['auto', 'auto']}
          />
          <Tooltip content={<DicaGrafico />} cursor={{ stroke: cores.tintaSuave, strokeDasharray: '3 3' }} />
          <Area type="monotone" dataKey={metrica} stroke="none" fill="url(#preenchimentoEvolucao)" isAnimationActive={false} />
          <Line
            type="monotone"
            dataKey={metrica}
            stroke={cor}
            strokeWidth={2.5}
            dot={<Ponto cor={cor} />}
            activeDot={{ r: 7, fill: cor, stroke: '#FFFFFF', strokeWidth: 2 }}
            animationDuration={600}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </Box>
  );
}
