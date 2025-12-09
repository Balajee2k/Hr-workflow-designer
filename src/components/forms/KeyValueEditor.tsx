// ============================================
// Key-Value Editor Component
// ============================================

import React from 'react';
import type { KeyValuePair } from '../../types';
import './FormStyles.css';

interface KeyValueEditorProps {
  label: string;
  pairs: KeyValuePair[];
  onChange: (pairs: KeyValuePair[]) => void;
}

export const KeyValueEditor: React.FC<KeyValueEditorProps> = ({
  label,
  pairs,
  onChange,
}) => {
  const handleAddPair = () => {
    onChange([...pairs, { key: '', value: '' }]);
  };

  const handleRemovePair = (index: number) => {
    const newPairs = pairs.filter((_, i) => i !== index);
    onChange(newPairs);
  };

  const handlePairChange = (
    index: number,
    field: 'key' | 'value',
    value: string
  ) => {
    const newPairs = pairs.map((pair, i) => {
      if (i === index) {
        return { ...pair, [field]: value };
      }
      return pair;
    });
    onChange(newPairs);
  };

  return (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <div className="key-value-list">
        {pairs.map((pair, index) => (
          <div key={index} className="key-value-row">
            <input
              type="text"
              placeholder="Key"
              value={pair.key}
              onChange={(e) => handlePairChange(index, 'key', e.target.value)}
              className="form-input key-input"
            />
            <input
              type="text"
              placeholder="Value"
              value={pair.value}
              onChange={(e) => handlePairChange(index, 'value', e.target.value)}
              className="form-input value-input"
            />
            <button
              type="button"
              onClick={() => handleRemovePair(index)}
              className="btn btn-icon btn-danger"
              title="Remove"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={handleAddPair}
        className="btn btn-secondary btn-small"
      >
        + Add {label.replace('s', '')}
      </button>
    </div>
  );
};

export default KeyValueEditor;
