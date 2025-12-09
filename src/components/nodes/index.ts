// ============================================
// Nodes Index - Export all custom nodes
// ============================================

import StartNode from './StartNode';
import TaskNode from './TaskNode';
import ApprovalNode from './ApprovalNode';
import AutomatedNode from './AutomatedNode';
import EndNode from './EndNode';
import { NodeType } from '../../types';

export { StartNode, TaskNode, ApprovalNode, AutomatedNode, EndNode };

// Node types mapping for React Flow
export const nodeTypes = {
  [NodeType.START]: StartNode,
  [NodeType.TASK]: TaskNode,
  [NodeType.APPROVAL]: ApprovalNode,
  [NodeType.AUTOMATED]: AutomatedNode,
  [NodeType.END]: EndNode,
};

export default nodeTypes;
