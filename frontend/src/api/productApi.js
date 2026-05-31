import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const productApi = {
  getAll: async () => {
    const response = await api.get('/products');
    return response.data;
  },
  create: async (data) => {
    const config = data instanceof FormData ? { headers: { 'Content-Type': 'multipart/form-data' } } : {};
    const response = await api.post('/products', data, config);
    return response.data;
  },
  update: async (id, data) => {
    const config = data instanceof FormData ? { headers: { 'Content-Type': 'multipart/form-data' } } : {};
    const response = await api.put(`/products/${id}`, data, config);
    return response.data;
  },
  delete: async (id) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },
};
