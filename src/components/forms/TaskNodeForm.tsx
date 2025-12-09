// ============================================
// Task Node Form Component
// ============================================

import React from 'react';
import type { TaskNodeData } from '../../types';
import KeyValueEditor from './KeyValueEditor';
import './FormStyles.css';

interface TaskNodeFormProps {
  data: TaskNodeData;
  onChange: (data: Partial<TaskNodeData>) => void;
}

export const TaskNodeForm: React.FC<TaskNodeFormProps> = ({ data, onChange }) => {
  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label">Title *</label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          className="form-input"
          placeholder="Enter task title"
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
          className="form-textarea"
          placeholder="Enter task description"
          rows={3}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Assignee</label>
        <input
          type="text"
          value={data.assignee}
          onChange={(e) => onChange({ assignee: e.target.value })}
          className="form-input"
          placeholder="Enter assignee name or email"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Due Date</label>
        <input
          type="date"
          value={data.dueDate}
          onChange={(e) => onChange({ dueDate: e.target.value })}
          className="form-input"
        />
      </div>

      <KeyValueEditor
        label="Custom Fields"
        pairs={data.customFields}
        onChange={(customFields) => onChange({ customFields })}
      />
    </div>
  );
};

export default TaskNodeForm;
