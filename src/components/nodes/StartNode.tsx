// ============================================
// Start Node Component
// ============================================

import React from 'react';
import type { NodeProps } from 'reactflow';
import type { StartNodeData } from '../../types';
import BaseNode from './BaseNode';

const StartNode: React.FC<NodeProps<StartNodeData>> = (props) => {
  return (
    <BaseNode
      {...props}
      icon="▶️"
      color="#22c55e"
      showTargetHandle={false}
      showSourceHandle={true}
    />
  );
};

export default StartNode;
