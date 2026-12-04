import { useState } from 'react';
import { Button, CircularProgress, Link, Stack, TextField, Typography } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { extrairMensagemErro } from '../services/api';
import ErrorAlert from '../components/ErrorAlert';
import CampoSenha from '../components/CampoSenha';
import LayoutAutenticacao from '../components/LayoutAutenticacao';

export default function RegisterPage() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register({ nome: nome.trim(), email: email.trim(), senha });
      navigate('/', { replace: true });
    } catch (err) {
      setError(extrairMensagemErro(err, 'Não foi possível criar a conta.'));
      setLoading(false);
    }
  };

  return (
    <LayoutAutenticacao titulo="Criar conta" descricao="Com a conta criada, é só registrar o primeiro treino.">
      <ErrorAlert message={error} onClose={() => setError('')} />

      <Stack component="form" onSubmit={handleSubmit} spacing={2.5}>
        <TextField
          label="Nome"
          autoComplete="name"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
          fullWidth
          autoFocus
        />
        <TextField
          label="E-mail"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          fullWidth
        />
        <CampoSenha
          label="Senha"
          autoComplete="new-password"
          helperText="Use pelo menos 6 caracteres."
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          slotProps={{ htmlInput: { minLength: 6 } }}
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
          {loading ? 'Criando conta...' : 'Criar conta'}
        </Button>
      </Stack>

      <Typography color="text.secondary" sx={{ mt: 4 }}>
        Já tem conta?{' '}
        <Link component={RouterLink} to="/login" color="secondary" fontWeight={600}>
          Entrar
        </Link>
      </Typography>
    </LayoutAutenticacao>
  );
}
