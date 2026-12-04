import api from './api';

export const treinoService = {
  async listar() {
    const { data } = await api.get('/api/treinos');
    return data;
  },

  async buscarPorId(id) {
    const { data } = await api.get(`/api/treinos/${id}`);
    return data;
  },

  async criar(payload) {
    const { data } = await api.post('/api/treinos', payload);
    return data;
  },

  async atualizar(id, payload) {
    const { data } = await api.put(`/api/treinos/${id}`, payload);
    return data;
  },

  async deletar(id) {
    await api.delete(`/api/treinos/${id}`);
  },

  async gerarDemonstracao() {
    const { data } = await api.post('/api/treinos/demo');
    return data;
  },
};
