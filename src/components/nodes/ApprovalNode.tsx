// ============================================
// Approval Node Component
// ============================================

import React from 'react';
import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import type { ApprovalNodeData } from '../../types';
import './NodeStyles.css';

const ApprovalNode: React.FC<NodeProps<ApprovalNodeData>> = ({ data, selected }) => {
  return (
    <div
      className={`workflow-node ${selected ? 'selected' : ''}`}
      style={{ borderColor: '#f59e0b' }}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="node-handle"
        style={{ backgroundColor: '#f59e0b' }}
      />
      
      <div className="node-header" style={{ backgroundColor: '#f59e0b' }}>
        <span className="node-icon">✅</span>
        <span className="node-type">{data.label}</span>
      </div>
      
      <div className="node-content">
        <div className="node-title">{data.title}</div>
        <div className="node-subtitle">
          <span
            className="node-badge"
            style={{ backgroundColor: '#fef3c7', color: '#92400e' }}
          >
            {data.approverRole}
          </span>
        </div>
        {data.autoApproveThreshold > 0 && (
          <div className="node-subtitle" style={{ marginTop: '8px' }}>
            Auto-approve: ≤ {data.autoApproveThreshold}
          </div>
        )}
      </div>
      
      <Handle
        type="source"
        position={Position.Bottom}
        className="node-handle"
        style={{ backgroundColor: '#f59e0b' }}
      />
    </div>
  );
};

export default ApprovalNode;
