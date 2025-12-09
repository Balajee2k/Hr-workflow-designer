// ============================================
// Base Node Component
// ============================================

import React from 'react';
import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import type { WorkflowNodeData } from '../../types';
import './NodeStyles.css';

interface BaseNodeProps extends NodeProps<WorkflowNodeData> {
  icon: string;
  color: string;
  showSourceHandle?: boolean;
  showTargetHandle?: boolean;
}

export const BaseNode: React.FC<BaseNodeProps> = ({
  data,
  selected,
  icon,
  color,
  showSourceHandle = true,
  showTargetHandle = true,
}) => {
  return (
    <div
      className={`workflow-node ${selected ? 'selected' : ''}`}
      style={{ borderColor: color }}
    >
      {showTargetHandle && (
        <Handle
          type="target"
          position={Position.Top}
          className="node-handle"
          style={{ backgroundColor: color }}
        />
      )}
      
      <div className="node-header" style={{ backgroundColor: color }}>
        <span className="node-icon">{icon}</span>
        <span className="node-type">{data.label}</span>
      </div>
      
      <div className="node-content">
        {'title' in data && data.title && (
          <div className="node-title">{data.title}</div>
        )}
        {'endMessage' in data && data.endMessage && (
          <div className="node-title">{data.endMessage}</div>
        )}
      </div>
      
      {showSourceHandle && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="node-handle"
          style={{ backgroundColor: color }}
        />
      )}
    </div>
  );
};

export default BaseNode;
