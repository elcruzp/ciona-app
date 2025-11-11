import axios from 'axios';

export const axiosClient = axios.create({
  baseURL: (import.meta as any)?.env?.VITE_API_URL || 'http://localhost:3000/api',
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
