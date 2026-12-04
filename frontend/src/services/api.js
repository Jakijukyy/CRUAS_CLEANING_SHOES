import axios from 'axios';

// Untuk development: pakai localhost.
// Untuk production (Vercel): set VITE_API_URL di Vercel Dashboard > Settings > Environment Variables.
const baseURL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token') || localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;