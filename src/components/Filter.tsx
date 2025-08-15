import React from 'react';

interface FilterProps {
  options: string[];
  selected: string;
  onChange: (value: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, selected, onChange }) => {
  return (
    <div className="filter">
      <label htmlFor="filter-select" className="sr-only">
        Filter options
      </label>
      <select
        id="filter-select"
        value={selected}
        onChange={e => onChange(e.target.value)}
        aria-label="Filter options"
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

export default Filter;