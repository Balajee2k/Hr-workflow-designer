// ============================================
// Mock API Layer
// ============================================

import type {
  AutomationAction,
  SimulationRequest,
  SimulationResponse,
  SimulationStep,
  WorkflowNode,
  WorkflowEdge,
} from '../types';
import { NodeType } from '../types';

// Simulated network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// ============================================
// Mock Data
// ============================================

const mockAutomations: AutomationAction[] = [
  {
    id: 'send_email',
    label: 'Send Email',
    params: ['to', 'subject', 'body'],
  },
  {
    id: 'generate_doc',
    label: 'Generate Document',
    params: ['template', 'recipient', 'format'],
  },
  {
    id: 'send_slack',
    label: 'Send Slack Message',
    params: ['channel', 'message'],
  },
  {
    id: 'update_database',
    label: 'Update Database Record',
    params: ['table', 'recordId', 'field', 'value'],
  },
  {
    id: 'create_ticket',
    label: 'Create Support Ticket',
    params: ['title', 'priority', 'assignee'],
  },
  {
    id: 'schedule_meeting',
    label: 'Schedule Meeting',
    params: ['title', 'participants', 'datetime', 'duration'],
  },
];

// ============================================
// API Functions
// ============================================

/**
 * GET /automations
 * Returns list of available automation actions
 */
export const getAutomations = async (): Promise<AutomationAction[]> => {
  await delay(300); // Simulate network delay
  return [...mockAutomations];
};

/**
 * POST /simulate
 * Simulates workflow execution and returns step-by-step results
 */
export const simulateWorkflow = async (
  request: SimulationRequest
): Promise<SimulationResponse> => {
  await delay(500); // Simulate network delay

  const { nodes, edges } = request;
  const steps: SimulationStep[] = [];
  const errors: string[] = [];
  const warnings: string[] = [];

  // Find start node
  const startNode = nodes.find((n) => n.type === NodeType.START);
  if (!startNode) {
    return {
      success: false,
      steps: [],
      totalDuration: 0,
      errors: ['No start node found in workflow'],
      warnings: [],
    };
  }

  // Build adjacency list for traversal
  const adjacencyList = buildAdjacencyList(nodes, edges);

  // Perform BFS traversal from start node
  const visited = new Set<string>();
  const queue: string[] = [startNode.id];
  let stepIndex = 0;

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    
    if (visited.has(currentId)) {
      continue;
    }
    
    visited.add(currentId);
    const currentNode = nodes.find((n) => n.id === currentId);
    
    if (!currentNode) {
      errors.push(`Node ${currentId} not found`);
      continue;
    }

    // Simulate step execution
    const step = await simulateStep(currentNode, stepIndex);
    steps.push(step);
    stepIndex++;

    // Add connected nodes to queue
    const nextNodes = adjacencyList.get(currentId) || [];
    for (const nextId of nextNodes) {
      if (!visited.has(nextId)) {
        queue.push(nextId);
      }
    }

    // Simulate processing time between steps
    await delay(100);
  }

  // Check for unvisited nodes (disconnected from main flow)
  const unvisitedNodes = nodes.filter((n) => !visited.has(n.id));
  if (unvisitedNodes.length > 0) {
    warnings.push(
      `${unvisitedNodes.length} node(s) are not connected to the main workflow flow`
    );
  }

  const totalDuration = steps.reduce((sum, step) => sum + (step.duration || 0), 0);

  return {
    success: errors.length === 0,
    steps,
    totalDuration,
    errors,
    warnings,
  };
};

// ============================================
// Helper Functions
// ============================================

function buildAdjacencyList(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[]
): Map<string, string[]> {
  const adjacencyList = new Map<string, string[]>();

  // Initialize with empty arrays for all nodes
  nodes.forEach((node) => {
    adjacencyList.set(node.id, []);
  });

  // Populate with edge connections
  edges.forEach((edge) => {
    const sourceList = adjacencyList.get(edge.source) || [];
    sourceList.push(edge.target);
    adjacencyList.set(edge.source, sourceList);
  });

  return adjacencyList;
}

async function simulateStep(
  node: WorkflowNode,
  index: number
): Promise<SimulationStep> {
  // Simulate random processing time (100-500ms)
  const duration = Math.floor(Math.random() * 400) + 100;
  await delay(50); // Small delay for visual effect

  const nodeType = node.type as NodeType;
  let message = '';

  switch (nodeType) {
    case NodeType.START:
      message = `Workflow started: ${(node.data as any).title || 'Unnamed'}`;
      break;
    case NodeType.TASK:
      message = `Task "${(node.data as any).title}" assigned to ${
        (node.data as any).assignee || 'unassigned'
      }`;
      break;
    case NodeType.APPROVAL:
      message = `Approval requested from ${(node.data as any).approverRole}`;
      break;
    case NodeType.AUTOMATED:
      message = `Automated action executed: ${
        (node.data as any).actionId || 'No action configured'
      }`;
      break;
    case NodeType.END:
      message = `Workflow completed: ${(node.data as any).endMessage || 'Done'}`;
      break;
    default:
      message = `Step ${index + 1} executed`;
  }

  return {
    nodeId: node.id,
    nodeType,
    nodeLabel: node.data.label || 'Unknown',
    status: 'completed',
    message,
    timestamp: new Date().toISOString(),
    duration,
  };
}

// ============================================
// API Client Object (for easier mocking/testing)
// ============================================

export const api = {
  getAutomations,
  simulateWorkflow,
};

export default api;
