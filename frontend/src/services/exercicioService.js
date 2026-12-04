import api from './api';

export const exercicioService = {
  async listarPorTreino(treinoId) {
    const { data } = await api.get(`/api/treinos/${treinoId}/exercicios`);
    return data;
  },

  async criar(treinoId, payload) {
    const { data } = await api.post(`/api/treinos/${treinoId}/exercicios`, payload);
    return data;
  },

  async atualizar(id, payload) {
    const { data } = await api.put(`/api/exercicios/${id}`, payload);
    return data;
  },

  async deletar(id) {
    await api.delete(`/api/exercicios/${id}`);
  },

  async listarNomes() {
    const { data } = await api.get('/api/exercicios/nomes');
    return data;
  },

  async buscarEvolucao(nome) {
    const { data } = await api.get('/api/exercicios/evolucao', {
      params: { nome },
    });
    return data;
  },
};
