import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import keycloak from '../auth/keycloak';

const apiClient = axios.create({
  baseURL: "http://localhost:8080"
})

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (keycloak?.token) {
      config.headers.Authorization = `Bearer ${keycloak.token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

export default apiClient