// ============================================
// End Node Form Component
// ============================================

import React from 'react';
import type { EndNodeData } from '../../types';
import './FormStyles.css';

interface EndNodeFormProps {
  data: EndNodeData;
  onChange: (data: Partial<EndNodeData>) => void;
}

export const EndNodeForm: React.FC<EndNodeFormProps> = ({ data, onChange }) => {
  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label">End Message</label>
        <textarea
          value={data.endMessage}
          onChange={(e) => onChange({ endMessage: e.target.value })}
          className="form-textarea"
          placeholder="Enter completion message"
          rows={3}
        />
      </div>

      <div className="form-group">
        <div className="form-checkbox-group">
          <input
            type="checkbox"
            id="showSummary"
            checked={data.showSummary}
            onChange={(e) => onChange({ showSummary: e.target.checked })}
            className="form-checkbox"
          />
          <label htmlFor="showSummary" className="form-checkbox-label">
            Show Summary
          </label>
        </div>
        <small style={{ color: '#6b7280', fontSize: '12px', marginTop: '4px', display: 'block' }}>
          When enabled, displays a summary of all completed steps at the end of
          the workflow.
        </small>
      </div>
    </div>
  );
};

export default EndNodeForm;
