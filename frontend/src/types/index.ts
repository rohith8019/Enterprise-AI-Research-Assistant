export interface Paper {
  id: number;
  title: string;
  author: string;
  year: number;
  abstract?: string;
  created_at: string;
}

export interface PaperCreateInput {
  title: string;
  author: string;
  year: number;
  abstract?: string;
}

export interface HealthStatus {
  status: 'online' | 'offline';
  timestamp?: string;
  latencyMs?: number;
}

export interface AboutInfo {
  name: string;
  version: string;
  description: string;
}
