import axiosClient from './axiosClient';

const evacApi = {
  getAllEvacCenters: () => axiosClient.get('/evaccenters'),
  getEvacCenterById: (id) => axiosClient.get(`/evaccenters/${id}`),
  createEvacCenter: (data) => axiosClient.post('/evaccenters', data),
  updateEvacCenter: (id, data) => axiosClient.put(`/evaccenters/${id}`, data),
  deleteEvacCenter: (id) => axiosClient.delete(`/evaccenters/${id}`),
};

export default evacApi;
