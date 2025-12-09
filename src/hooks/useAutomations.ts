// ============================================
// Custom Hook for Automation Actions
// ============================================

import { useState, useEffect, useCallback } from 'react';
import type { AutomationAction } from '../types';
import { api } from '../api/mockApi';

export interface UseAutomationsReturn {
  automations: AutomationAction[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useAutomations = (): UseAutomationsReturn => {
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAutomations = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await api.getAutomations();
      setAutomations(data);
    } catch (err) {
      console.error('Failed to fetch automations:', err);
      setError('Failed to load automation actions');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAutomations();
  }, [fetchAutomations]);

  return {
    automations,
    isLoading,
    error,
    refetch: fetchAutomations,
  };
};

export default useAutomations;
