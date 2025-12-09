// ============================================
// Sidebar Component - Draggable Node Palette
// ============================================

import React from 'react';
import { NodeType } from '../types';
import './Sidebar.css';

interface DraggableNodeProps {
  type: NodeType;
  label: string;
  icon: string;
  color: string;
}

const DraggableNode: React.FC<DraggableNodeProps> = ({ type, label, icon, color }) => {
  const onDragStart = (event: React.DragEvent<HTMLDivElement>) => {
    event.dataTransfer.setData('application/reactflow', type);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="draggable-node"
      onDragStart={onDragStart}
      draggable
      style={{ borderColor: color }}
    >
      <div className="draggable-node-icon" style={{ backgroundColor: color }}>
        {icon}
      </div>
      <div className="draggable-node-info">
        <span className="draggable-node-label">{label}</span>
      </div>
    </div>
  );
};

const nodeTypes: DraggableNodeProps[] = [
  { type: NodeType.START, label: 'Start Node', icon: '▶️', color: '#22c55e' },
  { type: NodeType.TASK, label: 'Task Node', icon: '📋', color: '#3b82f6' },
  { type: NodeType.APPROVAL, label: 'Approval Node', icon: '✅', color: '#f59e0b' },
  { type: NodeType.AUTOMATED, label: 'Automated Step', icon: '⚡', color: '#8b5cf6' },
  { type: NodeType.END, label: 'End Node', icon: '🏁', color: '#ef4444' },
];

interface SidebarProps {
  onClearWorkflow: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onClearWorkflow }) => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>HR Workflow Designer</h2>
        <p>Drag nodes onto the canvas</p>
      </div>

      <div className="sidebar-section">
        <h3>Node Types</h3>
        <div className="node-palette">
          {nodeTypes.map((nodeType) => (
            <DraggableNode key={nodeType.type} {...nodeType} />
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <h3>Instructions</h3>
        <ul className="instructions-list">
          <li>Drag nodes from above to the canvas</li>
          <li>Connect nodes by dragging from handles</li>
          <li>Click a node to edit its properties</li>
          <li>Press Delete or Backspace to remove selected elements</li>
        </ul>
      </div>

      <div className="sidebar-actions">
        <button
          className="btn btn-danger btn-block"
          onClick={() => {
            if (window.confirm('Clear all nodes and connections?')) {
              onClearWorkflow();
            }
          }}
        >
          🗑️ Clear Workflow
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
