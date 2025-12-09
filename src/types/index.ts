// ============================================
// HR Workflow Designer - Type Definitions
// ============================================

import type { Node, Edge } from 'reactflow';

// Node Types Constants
export const NodeType = {
  START: 'start',
  TASK: 'task',
  APPROVAL: 'approval',
  AUTOMATED: 'automated',
  END: 'end',
} as const;

export type NodeType = typeof NodeType[keyof typeof NodeType];

// Key-Value pair for metadata and custom fields
export interface KeyValuePair {
  key: string;
  value: string;
}

// Base node data interface
export interface BaseNodeData {
  label: string;
}

// Start Node Data
export interface StartNodeData extends BaseNodeData {
  title: string;
  metadata: KeyValuePair[];
}

// Task Node Data
export interface TaskNodeData extends BaseNodeData {
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: KeyValuePair[];
}

// Approval Node Data
export interface ApprovalNodeData extends BaseNodeData {
  title: string;
  approverRole: 'Manager' | 'HRBP' | 'Director' | string;
  autoApproveThreshold: number;
}

// Automated Step Node Data
export interface AutomatedNodeData extends BaseNodeData {
  title: string;
  actionId: string;
  actionParams: Record<string, string>;
}

// End Node Data
export interface EndNodeData extends BaseNodeData {
  endMessage: string;
  showSummary: boolean;
}

// Union type for all node data types
export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedNodeData
  | EndNodeData;

// Custom workflow node type
export type WorkflowNode = Node<WorkflowNodeData>;

// Workflow Edge type
export type WorkflowEdge = Edge;

// Complete Workflow type
export interface Workflow {
  id: string;
  name: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  createdAt: string;
  updatedAt: string;
}

// ============================================
// API Types
// ============================================

// Automation action from API
export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

// Simulation Request
export interface SimulationRequest {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

// Simulation Step Result
export interface SimulationStep {
  nodeId: string;
  nodeType: NodeType;
  nodeLabel: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'skipped';
  message: string;
  timestamp: string;
  duration?: number;
}

// Simulation Response
export interface SimulationResponse {
  success: boolean;
  steps: SimulationStep[];
  totalDuration: number;
  errors: string[];
  warnings: string[];
}

// ============================================
// Validation Types
// ============================================

export interface ValidationError {
  type: 'error' | 'warning';
  message: string;
  nodeId?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

// ============================================
// Drag and Drop Types
// ============================================

export interface DragItem {
  type: NodeType;
  label: string;
  icon: string;
}

// ============================================
// Default Node Data Factories
// ============================================

export const createDefaultStartNodeData = (): StartNodeData => ({
  label: 'Start',
  title: 'Workflow Start',
  metadata: [],
});

export const createDefaultTaskNodeData = (): TaskNodeData => ({
  label: 'Task',
  title: 'New Task',
  description: '',
  assignee: '',
  dueDate: '',
  customFields: [],
});

export const createDefaultApprovalNodeData = (): ApprovalNodeData => ({
  label: 'Approval',
  title: 'Approval Required',
  approverRole: 'Manager',
  autoApproveThreshold: 0,
});

export const createDefaultAutomatedNodeData = (): AutomatedNodeData => ({
  label: 'Automated Step',
  title: 'Automated Action',
  actionId: '',
  actionParams: {},
});

export const createDefaultEndNodeData = (): EndNodeData => ({
  label: 'End',
  endMessage: 'Workflow completed successfully',
  showSummary: true,
});

// Factory function to create default node data based on type
export const createDefaultNodeData = (type: NodeType): WorkflowNodeData => {
  switch (type) {
    case NodeType.START:
      return createDefaultStartNodeData();
    case NodeType.TASK:
      return createDefaultTaskNodeData();
    case NodeType.APPROVAL:
      return createDefaultApprovalNodeData();
    case NodeType.AUTOMATED:
      return createDefaultAutomatedNodeData();
    case NodeType.END:
      return createDefaultEndNodeData();
    default:
      throw new Error(`Unknown node type: ${type}`);
  }
};
