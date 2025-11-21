// src/lib/axios.ts

import Axios, { InternalAxiosRequestConfig } from 'axios';
import { env } from './env'; 
const API_BASE_URL = env.NEXT_PUBLIC_API_URL;

export const api = Axios.create({
  baseURL: API_BASE_URL, 
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Jika menggunakan cookie untuk auth
});
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {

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
    const status = error.response?.status;

    return Promise.reject(error);
  }
);