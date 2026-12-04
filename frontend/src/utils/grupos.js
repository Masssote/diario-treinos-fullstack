import { cores } from '../theme';

export const GRUPOS_MUSCULARES = [
  'Peito e Tríceps',
  'Costas e Bíceps',
  'Pernas e Glúteos',
  'Ombros e Abdômen',
  'Superior (Upper)',
  'Inferior (Lower)',
  'Full Body',
  'Cardio / Funcional',
];

const COR_POR_GRUPO = {
  'Peito e Tríceps': cores.vermelho,
  'Costas e Bíceps': cores.azul,
  'Pernas e Glúteos': cores.amarelo,
  'Ombros e Abdômen': cores.verde,
  'Superior (Upper)': '#8C5CC4',
  'Inferior (Lower)': '#C76A1E',
  'Full Body': cores.tinta,
  'Cardio / Funcional': '#1E9AA8',
};

export const corDoGrupo = (grupo) => COR_POR_GRUPO[grupo] || cores.tintaSuave;
