import axios from 'axios';

/**
 * Axios API client instance.
 *
 * All API requests to the FastAPI backend go through this client.
 * The base URL defaults to localhost:8000 (standard FastAPI dev server).
 */
export const api = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 8000,
});
