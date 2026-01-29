import Axios, { InternalAxiosRequestConfig } from 'axios';
import { env } from './env'; 

const AUTH_TOKEN_KEY = "auth_token"; 

export const getToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(AUTH_TOKEN_KEY) || sessionStorage.getItem(AUTH_TOKEN_KEY);
  }
  return null;
};


export const api = Axios.create({
  baseURL: env.NEXT_PUBLIC_API_URL, 
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (typeof window !== 'undefined') {
      const token = getToken(); 
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
       console.warn("Unauthorized access - possible invalid token");
    }
    return Promise.reject(error);
  }
);

export default api;