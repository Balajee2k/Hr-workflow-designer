// ============================================
// Node Form Panel - Main Form Container
// ============================================

import React from 'react';
import type { WorkflowNode, WorkflowNodeData } from '../../types';
import { NodeType } from '../../types';
import StartNodeForm from './StartNodeForm';
import TaskNodeForm from './TaskNodeForm';
import ApprovalNodeForm from './ApprovalNodeForm';
import AutomatedNodeForm from './AutomatedNodeForm';
import EndNodeForm from './EndNodeForm';
import './FormStyles.css';

interface NodeFormPanelProps {
  selectedNode: WorkflowNode | null;
  onUpdateNode: (nodeId: string, data: Partial<WorkflowNodeData>) => void;
  onDeleteNode: (nodeId: string) => void;
  onClose: () => void;
}

// Get node type display info
const getNodeTypeInfo = (type: string) => {
  switch (type) {
    case NodeType.START:
      return { label: 'Start Node', color: '#22c55e', icon: '▶️' };
    case NodeType.TASK:
      return { label: 'Task Node', color: '#3b82f6', icon: '📋' };
    case NodeType.APPROVAL:
      return { label: 'Approval Node', color: '#f59e0b', icon: '✅' };
    case NodeType.AUTOMATED:
      return { label: 'Automated Step', color: '#8b5cf6', icon: '⚡' };
    case NodeType.END:
      return { label: 'End Node', color: '#ef4444', icon: '🏁' };
    default:
      return { label: 'Unknown', color: '#6b7280', icon: '❓' };
  }
};

export const NodeFormPanel: React.FC<NodeFormPanelProps> = ({
  selectedNode,
  onUpdateNode,
  onDeleteNode,
  onClose,
}) => {
  if (!selectedNode) {
    return (
      <div className="node-form-panel">
        <div className="empty-form-state">
          <div className="empty-form-state-icon">👆</div>
          <div className="empty-form-state-text">
            Select a node on the canvas to edit its properties
          </div>
        </div>
      </div>
    );
  }

  const nodeTypeInfo = getNodeTypeInfo(selectedNode.type || '');

  const handleChange = (data: Partial<WorkflowNodeData>) => {
    onUpdateNode(selectedNode.id, data);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this node?')) {
      onDeleteNode(selectedNode.id);
    }
  };

  const renderForm = () => {
    switch (selectedNode.type) {
      case NodeType.START:
        return (
          <StartNodeForm
            data={selectedNode.data as any}
            onChange={handleChange}
          />
        );
      case NodeType.TASK:
        return (
          <TaskNodeForm
            data={selectedNode.data as any}
            onChange={handleChange}
          />
        );
      case NodeType.APPROVAL:
        return (
          <ApprovalNodeForm
            data={selectedNode.data as any}
            onChange={handleChange}
          />
        );
      case NodeType.AUTOMATED:
        return (
          <AutomatedNodeForm
            data={selectedNode.data as any}
            onChange={handleChange}
          />
        );
      case NodeType.END:
        return (
          <EndNodeForm
            data={selectedNode.data as any}
            onChange={handleChange}
          />
        );
      default:
        return <div>Unknown node type</div>;
    }
  };

  return (
    <div className="node-form-panel">
      <div className="form-header">
        <div>
          <span
            className="node-type-badge"
            style={{ backgroundColor: `${nodeTypeInfo.color}20`, color: nodeTypeInfo.color }}
          >
            {nodeTypeInfo.icon} {nodeTypeInfo.label}
          </span>
        </div>
        <button
          onClick={onClose}
          className="btn btn-icon"
          title="Close panel"
        >
          ✕
        </button>
      </div>

      {renderForm()}

      <div className="form-actions">
        <button
          onClick={handleDelete}
          className="btn btn-danger btn-block"
        >
          🗑️ Delete Node
        </button>
      </div>
    </div>
  );
};

export default NodeFormPanel;
