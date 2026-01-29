import axiosClient from './axiosClient';

const hazardApi = {
  getAllHazards: () => axiosClient.get('/hazards'),
  getHazardById: (id) => axiosClient.get(`/hazards/${id}`),
  getHazardsByCategory: (category) => axiosClient.get(`/hazards/category/${category}`),
  createHazard: (data) => axiosClient.post('/hazards', data),
  updateHazard: (id, data) => axiosClient.put(`/hazards/${id}`, data),
  deleteHazard: (id) => axiosClient.delete(`/hazards/${id}`),
};

export default hazardApi;
