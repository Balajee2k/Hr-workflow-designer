// ============================================
// Approval Node Form Component
// ============================================

import React from 'react';
import type { ApprovalNodeData } from '../../types';
import './FormStyles.css';

interface ApprovalNodeFormProps {
  data: ApprovalNodeData;
  onChange: (data: Partial<ApprovalNodeData>) => void;
}

const APPROVER_ROLES = ['Manager', 'HRBP', 'Director', 'VP', 'CFO', 'CEO'];

export const ApprovalNodeForm: React.FC<ApprovalNodeFormProps> = ({ data, onChange }) => {
  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label">Title *</label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          className="form-input"
          placeholder="Enter approval title"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Approver Role *</label>
        <select
          value={data.approverRole}
          onChange={(e) => onChange({ approverRole: e.target.value })}
          className="form-select"
        >
          {APPROVER_ROLES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Auto-Approve Threshold</label>
        <input
          type="number"
          value={data.autoApproveThreshold}
          onChange={(e) =>
            onChange({ autoApproveThreshold: parseInt(e.target.value) || 0 })
          }
          className="form-input"
          placeholder="0 = no auto-approve"
          min={0}
        />
        <small style={{ color: '#6b7280', fontSize: '12px', marginTop: '4px', display: 'block' }}>
          Set to 0 to disable auto-approval. Values above 0 will auto-approve
          requests at or below this threshold.
        </small>
      </div>
    </div>
  );
};

export default ApprovalNodeForm;
