import axios from 'axios';

const getBaseUrl = (): string => {
  const customUrl = localStorage.getItem('API_BASE_URL');
  if (customUrl) return customUrl;
  return 'http://localhost:8000';
};

export const api = axios.create({
  baseURL: getBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 8000,
});

// Update base URL dynamically if settings change
export const setApiBaseUrl = (url: string) => {
  localStorage.setItem('API_BASE_URL', url);
  api.defaults.baseURL = url;
};

export const resetApiBaseUrl = () => {
  localStorage.removeItem('API_BASE_URL');
  api.defaults.baseURL = 'http://localhost:8000';
};
