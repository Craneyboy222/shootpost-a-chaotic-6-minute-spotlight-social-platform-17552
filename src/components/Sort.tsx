import React from 'react';

interface SortProps {
  options: string[];
  selected: string;
  onChange: (value: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, selected, onChange }) => {
  return (
    <div className="sort">
      <label htmlFor="sort-select" className="sr-only">
        Sort options
      </label>
      <select
        id="sort-select"
        value={selected}
        onChange={e => onChange(e.target.value)}
        aria-label="Sort options"
      >
        {options.map(option => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Sort;