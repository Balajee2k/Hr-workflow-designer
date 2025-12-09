// ============================================
// Start Node Form Component
// ============================================

import React from 'react';
import type { StartNodeData } from '../../types';
import KeyValueEditor from './KeyValueEditor';
import './FormStyles.css';

interface StartNodeFormProps {
  data: StartNodeData;
  onChange: (data: Partial<StartNodeData>) => void;
}

export const StartNodeForm: React.FC<StartNodeFormProps> = ({ data, onChange }) => {
  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label">Start Title *</label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          className="form-input"
          placeholder="Enter workflow start title"
        />
      </div>

      <KeyValueEditor
        label="Metadata"
        pairs={data.metadata}
        onChange={(metadata) => onChange({ metadata })}
      />
    </div>
  );
};

export default StartNodeForm;
