// ============================================
// Custom Hook for Workflow Simulation
// ============================================

import { useState, useCallback } from 'react';
import type { WorkflowNode, WorkflowEdge, SimulationResponse } from '../types';
import { api } from '../api/mockApi';

export interface UseSimulationReturn {
  isSimulating: boolean;
  simulationResult: SimulationResponse | null;
  currentStep: number;
  runSimulation: (nodes: WorkflowNode[], edges: WorkflowEdge[]) => Promise<void>;
  resetSimulation: () => void;
  stepForward: () => void;
  stepBackward: () => void;
}

export const useSimulation = (): UseSimulationReturn => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState<SimulationResponse | null>(null);
  const [currentStep, setCurrentStep] = useState(0);

  const runSimulation = useCallback(
    async (nodes: WorkflowNode[], edges: WorkflowEdge[]) => {
      setIsSimulating(true);
      setSimulationResult(null);
      setCurrentStep(0);

      try {
        const result = await api.simulateWorkflow({ nodes, edges });
        setSimulationResult(result);
      } catch (error) {
        console.error('Simulation error:', error);
        setSimulationResult({
          success: false,
          steps: [],
          totalDuration: 0,
          errors: ['An error occurred during simulation'],
          warnings: [],
        });
      } finally {
        setIsSimulating(false);
      }
    },
    []
  );

  const resetSimulation = useCallback(() => {
    setSimulationResult(null);
    setCurrentStep(0);
    setIsSimulating(false);
  }, []);

  const stepForward = useCallback(() => {
    if (simulationResult && currentStep < simulationResult.steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  }, [simulationResult, currentStep]);

  const stepBackward = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  }, [currentStep]);

  return {
    isSimulating,
    simulationResult,
    currentStep,
    runSimulation,
    resetSimulation,
    stepForward,
    stepBackward,
  };
};

export default useSimulation;
