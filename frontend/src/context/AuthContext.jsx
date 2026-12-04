import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService';
import { EVENTO_SESSAO_EXPIRADA } from '../services/api';

const AuthContext = createContext(null);

const lerUsuarioSalvo = () => {
  try {
    return JSON.parse(localStorage.getItem('user')) || null;
  } catch {
    localStorage.removeItem('user');
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(lerUsuarioSalvo);
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [sessaoExpirada, setSessaoExpirada] = useState(false);

  const salvarSessao = useCallback((authData) => {
    const userData = { id: authData.id, nome: authData.nome, email: authData.email };
    localStorage.setItem('token', authData.token);
    localStorage.setItem('user', JSON.stringify(userData));
    setToken(authData.token);
    setUser(userData);
    setSessaoExpirada(false);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    const aoExpirar = () => {
      logout();
      setSessaoExpirada(true);
    };
    window.addEventListener(EVENTO_SESSAO_EXPIRADA, aoExpirar);
    return () => window.removeEventListener(EVENTO_SESSAO_EXPIRADA, aoExpirar);
  }, [logout]);

  const login = useCallback(
    async (credentials) => salvarSessao(await authService.login(credentials)),
    [salvarSessao]
  );

  const register = useCallback(
    async (payload) => salvarSessao(await authService.register(payload)),
    [salvarSessao]
  );

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      sessaoExpirada,
      login,
      register,
      logout,
    }),
    [user, token, sessaoExpirada, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
