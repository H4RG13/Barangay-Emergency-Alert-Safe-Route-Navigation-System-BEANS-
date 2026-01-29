import axiosClient from './axiosClient';

const alertApi = {
  getAllAlerts: () => axiosClient.get('/alerts'),
  getAlertById: (id) => axiosClient.get(`/alerts/${id}`),
  createAlert: (data) => axiosClient.post('/alerts', data),
  updateAlert: (id, data) => axiosClient.put(`/alerts/${id}`, data),
  deleteAlert: (id) => axiosClient.delete(`/alerts/${id}`),
};

export default alertApi;
