// ============================================
// Simulation Panel Component
// ============================================

import React, { useState } from 'react';
import type { WorkflowNode, WorkflowEdge, ValidationResult } from '../types';
import { useSimulation } from '../hooks';
import './SimulationPanel.css';

interface SimulationPanelProps {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  validateWorkflow: () => ValidationResult;
}

export const SimulationPanel: React.FC<SimulationPanelProps> = ({
  nodes,
  edges,
  validateWorkflow,
}) => {
  const {
    isSimulating,
    simulationResult,
    currentStep,
    runSimulation,
    resetSimulation,
    stepForward,
    stepBackward,
  } = useSimulation();

  const [showJson, setShowJson] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);

  const handleValidate = () => {
    const result = validateWorkflow();
    setValidationResult(result);
  };

  const handleSimulate = async () => {
    const validation = validateWorkflow();
    setValidationResult(validation);
    
    if (!validation.isValid) {
      return;
    }
    
    await runSimulation(nodes, edges);
  };

  const handleReset = () => {
    resetSimulation();
    setValidationResult(null);
  };

  const workflowJson = JSON.stringify({ nodes, edges }, null, 2);

  return (
    <div className="simulation-panel">
      <div className="simulation-header">
        <h3>🧪 Workflow Sandbox</h3>
        <p>Validate and simulate your workflow</p>
      </div>

      <div className="simulation-actions">
        <button
          className="btn btn-secondary"
          onClick={handleValidate}
          disabled={isSimulating}
        >
          🔍 Validate
        </button>
        <button
          className="btn btn-primary"
          onClick={handleSimulate}
          disabled={isSimulating || nodes.length === 0}
        >
          {isSimulating ? '⏳ Running...' : '▶️ Simulate'}
        </button>
        <button
          className="btn btn-secondary"
          onClick={handleReset}
          disabled={isSimulating}
        >
          🔄 Reset
        </button>
      </div>

      {/* Validation Results */}
      {validationResult && (
        <div className="validation-results">
          <h4>
            {validationResult.isValid ? '✅ Validation Passed' : '❌ Validation Failed'}
          </h4>
          {validationResult.errors.length > 0 && (
            <ul className="validation-messages">
              {validationResult.errors.map((error, index) => (
                <li
                  key={index}
                  className={`validation-message ${error.type}`}
                >
                  {error.type === 'error' ? '🔴' : '🟡'} {error.message}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Simulation Results */}
      {simulationResult && (
        <div className="simulation-results">
          <h4>
            {simulationResult.success
              ? '✅ Simulation Complete'
              : '❌ Simulation Failed'}
          </h4>

          {/* Step Navigation */}
          {simulationResult.steps.length > 0 && (
            <div className="step-navigation">
              <button
                className="btn btn-small btn-secondary"
                onClick={stepBackward}
                disabled={currentStep === 0}
              >
                ← Prev
              </button>
              <span className="step-counter">
                Step {currentStep + 1} of {simulationResult.steps.length}
              </span>
              <button
                className="btn btn-small btn-secondary"
                onClick={stepForward}
                disabled={currentStep >= simulationResult.steps.length - 1}
              >
                Next →
              </button>
            </div>
          )}

          {/* Timeline */}
          <div className="simulation-timeline">
            {simulationResult.steps.map((step, index) => (
              <div
                key={step.nodeId}
                className={`timeline-step ${
                  index <= currentStep ? 'active' : ''
                } ${index === currentStep ? 'current' : ''}`}
              >
                <div className="timeline-marker">
                  {index < currentStep ? '✓' : index + 1}
                </div>
                <div className="timeline-content">
                  <div className="timeline-label">{step.nodeLabel}</div>
                  <div className="timeline-message">{step.message}</div>
                  {step.duration && (
                    <div className="timeline-duration">{step.duration}ms</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="simulation-summary">
            <div className="summary-item">
              <span>Total Steps:</span>
              <strong>{simulationResult.steps.length}</strong>
            </div>
            <div className="summary-item">
              <span>Total Duration:</span>
              <strong>{simulationResult.totalDuration}ms</strong>
            </div>
          </div>

          {/* Errors & Warnings */}
          {simulationResult.errors.length > 0 && (
            <div className="simulation-errors">
              <h5>Errors:</h5>
              <ul>
                {simulationResult.errors.map((error, i) => (
                  <li key={i}>{error}</li>
                ))}
              </ul>
            </div>
          )}

          {simulationResult.warnings.length > 0 && (
            <div className="simulation-warnings">
              <h5>Warnings:</h5>
              <ul>
                {simulationResult.warnings.map((warning, i) => (
                  <li key={i}>{warning}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* JSON Export */}
      <div className="json-export">
        <button
          className="btn btn-secondary btn-small"
          onClick={() => setShowJson(!showJson)}
        >
          {showJson ? '📦 Hide JSON' : '📦 Show JSON'}
        </button>
        {showJson && (
          <div className="json-viewer">
            <pre>{workflowJson}</pre>
            <button
              className="btn btn-secondary btn-small"
              onClick={() => navigator.clipboard.writeText(workflowJson)}
            >
              📋 Copy to Clipboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SimulationPanel;
