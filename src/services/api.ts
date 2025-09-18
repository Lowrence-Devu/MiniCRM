import axios from 'axios';
import { API_BASE_URL } from '@/utils/constants';
import { getToken, clearToken } from '@/services/authStorage';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

apiClient.interceptors.request.use(async config => {
  const token = await getToken();
  if (token) {
    config.headers = {
      ...(config.headers || {}),
      Authorization: `Bearer ${token}`,
    } as any;
  }
  return config;
});

apiClient.interceptors.response.use(response => response, async error => {
  const status = error?.response?.status;
  if (status === 401) {
    await clearToken();
  }
  return Promise.reject(error);
});


