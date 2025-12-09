// ============================================
// Task Node Component
// ============================================

import React from 'react';
import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import type { TaskNodeData } from '../../types';
import './NodeStyles.css';

const TaskNode: React.FC<NodeProps<TaskNodeData>> = ({ data, selected }) => {
  return (
    <div
      className={`workflow-node ${selected ? 'selected' : ''}`}
      style={{ borderColor: '#3b82f6' }}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="node-handle"
        style={{ backgroundColor: '#3b82f6' }}
      />
      
      <div className="node-header" style={{ backgroundColor: '#3b82f6' }}>
        <span className="node-icon">📋</span>
        <span className="node-type">{data.label}</span>
      </div>
      
      <div className="node-content">
        <div className="node-title">{data.title}</div>
        {data.assignee && (
          <div className="node-subtitle">👤 {data.assignee}</div>
        )}
        {data.dueDate && (
          <div className="node-subtitle">📅 {data.dueDate}</div>
        )}
      </div>
      
      <Handle
        type="source"
        position={Position.Bottom}
        className="node-handle"
        style={{ backgroundColor: '#3b82f6' }}
      />
    </div>
  );
};

export default TaskNode;
