import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const auth = {
  register: (data) => api.post('/api/auth/register', data),
  login: (data) => api.post('/api/auth/login', data),
  getMe: () => api.get('/api/auth/me'),
  updateMe: (data) => api.patch('/api/auth/me', data),
};

export const portfolio = {
  getAll: () => api.get('/api/portfolio'),
  add: (data) => api.post('/api/portfolio', data),
  delete: (id) => api.delete(`/api/portfolio/${id}`),
  getValue: () => api.get('/api/portfolio/value'),
};

export const expenses = {
  getAll: () => api.get('/api/expenses'),
  add: (data) => api.post('/api/expenses', data),
  getMonthly: () => api.get('/api/expenses/monthly'),
  getDaily: () => api.get('/api/expenses/daily'),
};

export const dashboard = {
  get: () => api.get('/api/dashboard'),
};

export default api;
