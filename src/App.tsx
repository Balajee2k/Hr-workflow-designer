// ============================================
// HR Workflow Designer - Main Application
// ============================================

import React, { useState } from 'react';
import { useWorkflow } from './hooks';
import { Sidebar } from './components/Sidebar';
import { WorkflowCanvas } from './components/WorkflowCanvas';
import { NodeFormPanel } from './components/forms/NodeFormPanel';
import { SimulationPanel } from './components/SimulationPanel';
import './App.css';

const App: React.FC = () => {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNodeData,
    deleteNode,
    selectedNode,
    setSelectedNodeId,
    validateWorkflow,
    clearWorkflow,
  } = useWorkflow();

  const [showSimulation, setShowSimulation] = useState(false);

  return (
    <div className="app">
      {/* Left Sidebar - Node Palette */}
      <Sidebar onClearWorkflow={clearWorkflow} />

      {/* Main Canvas Area */}
      <div className="main-area">
        {/* Top Toolbar */}
        <div className="toolbar">
          <div className="toolbar-left">
            <h1>Workflow Designer</h1>
            <span className="node-count">
              {nodes.length} node{nodes.length !== 1 ? 's' : ''} •{' '}
              {edges.length} connection{edges.length !== 1 ? 's' : ''}
            </span>
          </div>
          <div className="toolbar-right">
            <button
              className={`btn ${showSimulation ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setShowSimulation(!showSimulation)}
            >
              {showSimulation ? '✕ Close Sandbox' : '🧪 Open Sandbox'}
            </button>
          </div>
        </div>

        {/* Canvas */}
        <div className="canvas-container">
          <WorkflowCanvas
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onAddNode={addNode}
            onNodeSelect={setSelectedNodeId}
            selectedNodeId={selectedNode?.id || null}
          />
        </div>
      </div>

      {/* Right Panel - Node Editor or Simulation */}
      {showSimulation ? (
        <SimulationPanel
          nodes={nodes}
          edges={edges}
          validateWorkflow={validateWorkflow}
        />
      ) : (
        <NodeFormPanel
          selectedNode={selectedNode}
          onUpdateNode={updateNodeData}
          onDeleteNode={deleteNode}
          onClose={() => setSelectedNodeId(null)}
        />
      )}
    </div>
  );
};

export default App;
