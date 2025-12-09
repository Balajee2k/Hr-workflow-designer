// ============================================
// End Node Component
// ============================================

import React from 'react';
import type { NodeProps } from 'reactflow';
import type { EndNodeData } from '../../types';
import BaseNode from './BaseNode';

const EndNode: React.FC<NodeProps<EndNodeData>> = (props) => {
  return (
    <BaseNode
      {...props}
      icon="🏁"
      color="#ef4444"
      showTargetHandle={true}
      showSourceHandle={false}
    />
  );
};

export default EndNode;
