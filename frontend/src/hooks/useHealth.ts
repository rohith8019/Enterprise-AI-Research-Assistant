import { useState, useEffect } from 'react';
import { paperService } from '../services/paperService';
import { HealthStatus } from '../types';

export function useHealth(pollIntervalMs = 10000): HealthStatus & { checkHealth: () => Promise<void> } {
  const [health, setHealth] = useState<HealthStatus>({
    status: 'offline',
  });

  const checkHealth = async () => {
    const res = await paperService.getHealth();
    setHealth(res);
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, pollIntervalMs);
    return () => clearInterval(interval);
  }, [pollIntervalMs]);

  return { ...health, checkHealth };
}
