import { createTheme } from '@mui/material/styles';

export const cores = {
  concreto: '#E9ECEF',
  papel: '#FFFFFF',
  tinta: '#15233F',
  tintaSuave: '#5B667A',
  linha: '#D3D8DF',
  vermelho: '#D0312D',
  azul: '#2357C6',
  amarelo: '#E8B21A',
  verde: '#2E8B57',
};

export const fonteDisplay = '"Barlow Condensed", "Arial Narrow", sans-serif';
const fonteTexto = '"Barlow", "Segoe UI", system-ui, sans-serif';

const titulo = (fontSize, fontWeight = 700, lineHeight = 1.05) => ({
  fontFamily: fonteDisplay,
  fontWeight,
  fontSize,
  lineHeight,
  letterSpacing: '-0.005em',
});

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: cores.tinta, contrastText: '#FFFFFF' },
    secondary: { main: cores.azul, contrastText: '#FFFFFF' },
    error: { main: cores.vermelho },
    success: { main: cores.verde },
    background: { default: cores.concreto, paper: cores.papel },
    text: { primary: cores.tinta, secondary: cores.tintaSuave },
    divider: cores.linha,
  },
  shape: { borderRadius: 6 },
  typography: {
    fontFamily: fonteTexto,
    h1: titulo('3.5rem'),
    h2: titulo('2.75rem'),
    h3: titulo('2.25rem'),
    h4: titulo('1.75rem', 600, 1.1),
    h5: titulo('1.375rem', 600, 1.15),
    h6: titulo('1.125rem', 600, 1.2),
    subtitle1: { fontWeight: 600, lineHeight: 1.35 },
    subtitle2: { fontWeight: 600 },
    body1: { lineHeight: 1.55 },
    body2: { lineHeight: 1.5 },
    button: { textTransform: 'none', fontWeight: 600, fontSize: '0.95rem' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { fontVariantNumeric: 'tabular-nums' },
        '::selection': { background: 'rgba(35, 87, 198, 0.2)' },
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            animationDuration: '0.01ms !important',
            transitionDuration: '0.01ms !important',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: { root: { backgroundImage: 'none' } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { paddingInline: 16 },
        sizeLarge: { paddingBlock: 11 },
      },
    },
    MuiButtonBase: {
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': { outline: `2px solid ${cores.azul}`, outlineOffset: 2 },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: cores.papel,
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: cores.tintaSuave },
        },
        notchedOutline: { borderColor: cores.linha },
      },
    },
    MuiDialog: {
      styleOverrides: { paper: { borderRadius: 12 } },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: { fontFamily: fonteDisplay, fontWeight: 700, fontSize: '1.6rem', paddingBottom: 4 },
      },
    },
    MuiDialogActions: {
      styleOverrides: { root: { padding: '12px 24px 20px' } },
    },
    MuiTooltip: {
      defaultProps: { arrow: true },
      styleOverrides: {
        tooltip: { backgroundColor: cores.tinta, fontSize: 13, fontWeight: 500 },
        arrow: { color: cores.tinta },
      },
    },
    MuiAlert: {
      styleOverrides: { root: { borderRadius: 8 } },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          paddingInline: 14,
          '&.Mui-selected, &.Mui-selected:hover': {
            backgroundColor: cores.tinta,
            color: '#FFFFFF',
          },
        },
      },
    },
  },
});

export default theme;
