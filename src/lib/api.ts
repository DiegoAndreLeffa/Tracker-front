import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:3000', // A URL do nosso NestJS
});

// Interceptor: Antes de qualquer requisição sair do front, ele injeta o Token JWT
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('tracker_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});