import axios from 'axios';
import toast from 'react-hot-toast';
import { API_BASE_URL } from '../utils/constants';

const client = axios.create({
  baseURL: API_BASE_URL,
});

client.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      switch (status) {
        case 401:
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          toast.error('Сесію завершено');
          window.location.href = '/login';
          break;
        case 403:
          toast.error('Немає доступу');
          break;
        case 404:
          toast.error('Не знайдено');
          break;
        case 400:
          toast.error(data.message || 'Помилка запиту');
          break;
        case 500:
          toast.error(data.message || 'Помилка сервера');
          break;
        default:
          toast.error('Виникла помилка');
      }
    } else if (error.request) {
      toast.error('Проблема з підключенням');
    }
    return Promise.reject(error);
  }
);

export default client;
