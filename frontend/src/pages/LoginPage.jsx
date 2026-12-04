import { useState } from 'react';
import { Alert, Button, CircularProgress, Link, Stack, TextField, Typography } from '@mui/material';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { extrairMensagemErro } from '../services/api';
import ErrorAlert from '../components/ErrorAlert';
import CampoSenha from '../components/CampoSenha';
import LayoutAutenticacao from '../components/LayoutAutenticacao';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login, sessaoExpirada } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login({ email: email.trim(), senha });
      navigate(location.state?.de || '/', { replace: true });
    } catch (err) {
      setError(extrairMensagemErro(err, 'E-mail ou senha incorretos.'));
      setLoading(false);
    }
  };

  return (
    <LayoutAutenticacao titulo="Entrar" descricao="Acesse seu diário para registrar o treino de hoje.">
      {sessaoExpirada && !error && (
        <Alert severity="info" sx={{ mb: 3 }}>
          Sua sessão expirou. Entre novamente para continuar.
        </Alert>
      )}
      <ErrorAlert message={error} onClose={() => setError('')} />

      <Stack component="form" onSubmit={handleSubmit} spacing={2.5}>
        <TextField
          label="E-mail"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          fullWidth
          autoFocus
        />
        <CampoSenha
          label="Senha"
          autoComplete="current-password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
          fullWidth
        />
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={loading}
          startIcon={loading ? <CircularProgress size={18} color="inherit" /> : null}
          fullWidth
        >
          {loading ? 'Entrando...' : 'Entrar'}
        </Button>
      </Stack>

      <Typography color="text.secondary" sx={{ mt: 4 }}>
        Ainda não tem conta?{' '}
        <Link component={RouterLink} to="/register" color="secondary" fontWeight={600}>
          Criar conta
        </Link>
      </Typography>
    </LayoutAutenticacao>
  );
}
