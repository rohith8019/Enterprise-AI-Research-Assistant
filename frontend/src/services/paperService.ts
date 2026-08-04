import { api } from './api';
import { Paper, PaperCreateInput, HealthStatus, AboutInfo } from '../types';

export const paperService = {
  // Health API
  async getHealth(): Promise<HealthStatus> {
    const startTime = performance.now();
    try {
      const response = await api.get('/health');
      const latencyMs = Math.round(performance.now() - startTime);
      return {
        status: response.data.status === 'online' ? 'online' : 'offline',
        timestamp: response.data.timestamp,
        latencyMs,
      };
    } catch (error) {
      return {
        status: 'offline',
        latencyMs: Math.round(performance.now() - startTime),
      };
    }
  },

  // About API
  async getAbout(): Promise<AboutInfo> {
    const response = await api.get('/about');
    return response.data;
  },

  // Papers CRUD API
  async getPapers(): Promise<Paper[]> {
    const response = await api.get('/papers');
    return response.data;
  },

  async getPaperById(id: number): Promise<Paper> {
    const response = await api.get(`/papers/${id}`);
    return response.data;
  },

  async createPaper(data: PaperCreateInput): Promise<Paper> {
    const response = await api.post('/papers', data);
    return response.data;
  },

  async deletePaper(id: number): Promise<{ message: string }> {
    const response = await api.delete(`/papers/${id}`);
    return response.data;
  },
};
