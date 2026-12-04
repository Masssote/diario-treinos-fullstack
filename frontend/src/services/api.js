import axios from 'axios';

export const EVENTO_SESSAO_EXPIRADA = 'diario:sessao-expirada';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const enviouToken = Boolean(error.config?.headers?.Authorization);
    if (error.response?.status === 401 && enviouToken) {
      window.dispatchEvent(new Event(EVENTO_SESSAO_EXPIRADA));
    }
    return Promise.reject(error);
  }
);

export function extrairMensagemErro(error, fallback = 'Não foi possível concluir a operação.') {
  if (!error?.response) {
    if (error?.code === 'ECONNABORTED') {
      return 'O servidor demorou para responder. Tente novamente.';
    }
    return 'Sem conexão com o servidor. Verifique se o backend está em execução.';
  }
  const data = error.response.data;
  const primeiroErroCampo = data?.fieldErrors && Object.values(data.fieldErrors)[0];
  return primeiroErroCampo || data?.message || fallback;
}

export default api;
