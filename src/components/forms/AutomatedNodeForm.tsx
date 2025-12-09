// ============================================
// Automated Node Form Component
// ============================================

import React from 'react';
import type { AutomatedNodeData } from '../../types';
import { useAutomations } from '../../hooks';
import './FormStyles.css';

interface AutomatedNodeFormProps {
  data: AutomatedNodeData;
  onChange: (data: Partial<AutomatedNodeData>) => void;
}

export const AutomatedNodeForm: React.FC<AutomatedNodeFormProps> = ({
  data,
  onChange,
}) => {
  const { automations, isLoading, error } = useAutomations();

  // Get currently selected action
  const selectedAction = automations.find((a) => a.id === data.actionId);

  // Update action params when action changes
  const handleActionChange = (actionId: string) => {
    const action = automations.find((a) => a.id === actionId);
    const params: Record<string, string> = {};
    
    if (action) {
      action.params.forEach((param) => {
        params[param] = data.actionParams[param] || '';
      });
    }
    
    onChange({ actionId, actionParams: params });
  };

  // Update individual param
  const handleParamChange = (paramName: string, value: string) => {
    onChange({
      actionParams: {
        ...data.actionParams,
        [paramName]: value,
      },
    });
  };

  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label">Title *</label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          className="form-input"
          placeholder="Enter automated step title"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Action *</label>
        {isLoading ? (
          <div className="form-input" style={{ color: '#6b7280' }}>
            Loading actions...
          </div>
        ) : error ? (
          <div className="form-input" style={{ color: '#dc2626' }}>
            {error}
          </div>
        ) : (
          <select
            value={data.actionId}
            onChange={(e) => handleActionChange(e.target.value)}
            className="form-select"
          >
            <option value="">Select an action</option>
            {automations.map((action) => (
              <option key={action.id} value={action.id}>
                {action.label}
              </option>
            ))}
          </select>
        )}
      </div>

      {selectedAction && selectedAction.params.length > 0 && (
        <div className="dynamic-params">
          <div className="dynamic-params-title">Action Parameters</div>
          {selectedAction.params.map((param) => (
            <div key={param} className="form-group">
              <label className="form-label">
                {param.charAt(0).toUpperCase() + param.slice(1).replace(/([A-Z])/g, ' $1')}
              </label>
              <input
                type="text"
                value={data.actionParams[param] || ''}
                onChange={(e) => handleParamChange(param, e.target.value)}
                className="form-input"
                placeholder={`Enter ${param}`}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AutomatedNodeForm;
