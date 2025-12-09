// ============================================
// Custom Hooks for Workflow Management
// ============================================

import { useState, useCallback, useMemo } from 'react';
import {
  useNodesState,
  useEdgesState,
  addEdge,
} from 'reactflow';
import type {
  Connection,
  Edge,
  Node,
  OnNodesChange,
  OnEdgesChange,
  OnConnect,
} from 'reactflow';
import { v4 as uuidv4 } from 'uuid';
import type { WorkflowNode, WorkflowEdge, WorkflowNodeData, ValidationResult, ValidationError } from '../types';
import { NodeType, createDefaultNodeData } from '../types';

export interface UseWorkflowReturn {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  addNode: (type: NodeType, position: { x: number; y: number }) => void;
  updateNodeData: (nodeId: string, data: Partial<WorkflowNodeData>) => void;
  deleteNode: (nodeId: string) => void;
  deleteEdge: (edgeId: string) => void;
  selectedNode: WorkflowNode | null;
  setSelectedNodeId: (nodeId: string | null) => void;
  validateWorkflow: () => ValidationResult;
  clearWorkflow: () => void;
}

export const useWorkflow = (): UseWorkflowReturn => {
  const [nodes, setNodes, onNodesChange] = useNodesState<WorkflowNodeData>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Get selected node
  const selectedNode = useMemo(() => {
    return nodes.find((n) => n.id === selectedNodeId) || null;
  }, [nodes, selectedNodeId]) as WorkflowNode | null;

  // Handle edge connections
  const onConnect: OnConnect = useCallback(
    (connection: Connection) => {
      const newEdge: Edge = {
        ...connection,
        id: `edge-${uuidv4()}`,
        type: 'smoothstep',
        animated: true,
      } as Edge;
      setEdges((eds) => addEdge(newEdge, eds));
    },
    [setEdges]
  );

  // Add a new node to the canvas
  const addNode = useCallback(
    (type: NodeType, position: { x: number; y: number }) => {
      const newNode: Node<WorkflowNodeData> = {
        id: `node-${uuidv4()}`,
        type,
        position,
        data: createDefaultNodeData(type),
      };
      setNodes((nds) => [...nds, newNode]);
    },
    [setNodes]
  );

  // Update node data
  const updateNodeData = useCallback(
    (nodeId: string, data: Partial<WorkflowNodeData>) => {
      setNodes((nds) =>
        nds.map((node) => {
          if (node.id === nodeId) {
            return {
              ...node,
              data: { ...node.data, ...data },
            };
          }
          return node;
        })
      );
    },
    [setNodes]
  );

  // Delete a node and its connected edges
  const deleteNode = useCallback(
    (nodeId: string) => {
      setNodes((nds) => nds.filter((n) => n.id !== nodeId));
      setEdges((eds) =>
        eds.filter((e) => e.source !== nodeId && e.target !== nodeId)
      );
      if (selectedNodeId === nodeId) {
        setSelectedNodeId(null);
      }
    },
    [setNodes, setEdges, selectedNodeId]
  );

  // Delete an edge
  const deleteEdge = useCallback(
    (edgeId: string) => {
      setEdges((eds) => eds.filter((e) => e.id !== edgeId));
    },
    [setEdges]
  );

  // Validate the workflow
  const validateWorkflow = useCallback((): ValidationResult => {
    const errors: ValidationError[] = [];

    // Check for at least one start node
    const startNodes = nodes.filter((n) => n.type === NodeType.START);
    if (startNodes.length === 0) {
      errors.push({
        type: 'error',
        message: 'Workflow must have at least one Start node',
      });
    } else if (startNodes.length > 1) {
      errors.push({
        type: 'warning',
        message: 'Workflow has multiple Start nodes',
      });
    }

    // Check for at least one end node
    const endNodes = nodes.filter((n) => n.type === NodeType.END);
    if (endNodes.length === 0) {
      errors.push({
        type: 'error',
        message: 'Workflow must have at least one End node',
      });
    }

    // Check for disconnected nodes
    const connectedNodeIds = new Set<string>();
    edges.forEach((edge) => {
      connectedNodeIds.add(edge.source);
      connectedNodeIds.add(edge.target);
    });

    nodes.forEach((node) => {
      if (nodes.length > 1 && !connectedNodeIds.has(node.id)) {
        errors.push({
          type: 'warning',
          message: `Node "${node.data.label}" is not connected to any other nodes`,
          nodeId: node.id,
        });
      }
    });

    // Check that Start node has no incoming edges
    startNodes.forEach((startNode) => {
      const hasIncoming = edges.some((e) => e.target === startNode.id);
      if (hasIncoming) {
        errors.push({
          type: 'error',
          message: 'Start node should not have incoming connections',
          nodeId: startNode.id,
        });
      }
    });

    // Check that End node has no outgoing edges
    endNodes.forEach((endNode) => {
      const hasOutgoing = edges.some((e) => e.source === endNode.id);
      if (hasOutgoing) {
        errors.push({
          type: 'error',
          message: 'End node should not have outgoing connections',
          nodeId: endNode.id,
        });
      }
    });

    // Detect cycles using DFS
    const hasCycle = detectCycle(nodes, edges);
    if (hasCycle) {
      errors.push({
        type: 'error',
        message: 'Workflow contains a cycle, which may cause infinite loops',
      });
    }

    return {
      isValid: errors.filter((e) => e.type === 'error').length === 0,
      errors,
    };
  }, [nodes, edges]);

  // Clear the entire workflow
  const clearWorkflow = useCallback(() => {
    setNodes([]);
    setEdges([]);
    setSelectedNodeId(null);
  }, [setNodes, setEdges]);

  return {
    nodes: nodes as WorkflowNode[],
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNodeData,
    deleteNode,
    deleteEdge,
    selectedNode,
    setSelectedNodeId,
    validateWorkflow,
    clearWorkflow,
  };
};

// Helper function to detect cycles in the graph
function detectCycle(nodes: Node[], edges: Edge[]): boolean {
  const adjacencyList = new Map<string, string[]>();

  nodes.forEach((node) => {
    adjacencyList.set(node.id, []);
  });

  edges.forEach((edge) => {
    const list = adjacencyList.get(edge.source) || [];
    list.push(edge.target);
    adjacencyList.set(edge.source, list);
  });

  const visited = new Set<string>();
  const recursionStack = new Set<string>();

  function dfs(nodeId: string): boolean {
    visited.add(nodeId);
    recursionStack.add(nodeId);

    const neighbors = adjacencyList.get(nodeId) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor)) {
          return true;
        }
      } else if (recursionStack.has(neighbor)) {
        return true;
      }
    }

    recursionStack.delete(nodeId);
    return false;
  }

  for (const node of nodes) {
    if (!visited.has(node.id)) {
      if (dfs(node.id)) {
        return true;
      }
    }
  }

  return false;
}

export default useWorkflow;
