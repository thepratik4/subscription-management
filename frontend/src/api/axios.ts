// src/api/axios.ts
import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach token
axiosInstance.interceptors.request.use((config) => {
  if (!config.url?.includes('/auth')) {
    const sessionStr = localStorage.getItem('session');
    if (sessionStr) {
      const session = JSON.parse(sessionStr);
      if (session.token) {
        config.headers.Authorization = `Bearer ${session.token}`;
      }
    }
  }
  return config;
});

// ❌ DO NOT redirect here
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn('Unauthorized – token invalid or expired');
      localStorage.removeItem('session');
      // let React handle navigation
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
