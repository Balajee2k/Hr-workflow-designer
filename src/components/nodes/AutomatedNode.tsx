// ============================================
// Automated Step Node Component
// ============================================

import React from 'react';
import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import type { AutomatedNodeData } from '../../types';
import './NodeStyles.css';

const AutomatedNode: React.FC<NodeProps<AutomatedNodeData>> = ({ data, selected }) => {
  return (
    <div
      className={`workflow-node ${selected ? 'selected' : ''}`}
      style={{ borderColor: '#8b5cf6' }}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="node-handle"
        style={{ backgroundColor: '#8b5cf6' }}
      />
      
      <div className="node-header" style={{ backgroundColor: '#8b5cf6' }}>
        <span className="node-icon">⚡</span>
        <span className="node-type">{data.label}</span>
      </div>
      
      <div className="node-content">
        <div className="node-title">{data.title}</div>
        {data.actionId && (
          <div className="node-subtitle">
            <span
              className="node-badge"
              style={{ backgroundColor: '#ede9fe', color: '#5b21b6' }}
            >
              {data.actionId}
            </span>
          </div>
        )}
      </div>
      
      <Handle
        type="source"
        position={Position.Bottom}
        className="node-handle"
        style={{ backgroundColor: '#8b5cf6' }}
      />
    </div>
  );
};

export default AutomatedNode;
