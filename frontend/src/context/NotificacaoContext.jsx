import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { Alert, Snackbar } from '@mui/material';

const NotificacaoContext = createContext(() => {});

export function NotificacaoProvider({ children }) {
  const [aviso, setAviso] = useState({ aberto: false, mensagem: '', tipo: 'success', chave: 0 });

  const notificar = useCallback((mensagem, tipo = 'success') => {
    setAviso({ aberto: true, mensagem, tipo, chave: Date.now() });
  }, []);

  const fechar = (_, motivo) => {
    if (motivo === 'clickaway') return;
    setAviso((atual) => ({ ...atual, aberto: false }));
  };

  const valor = useMemo(() => notificar, [notificar]);

  return (
    <NotificacaoContext.Provider value={valor}>
      {children}
      <Snackbar
        key={aviso.chave}
        open={aviso.aberto}
        autoHideDuration={4000}
        onClose={fechar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={aviso.tipo} variant="filled" onClose={fechar} sx={{ alignItems: 'center' }}>
          {aviso.mensagem}
        </Alert>
      </Snackbar>
    </NotificacaoContext.Provider>
  );
}

export function useNotificacao() {
  return useContext(NotificacaoContext);
}
