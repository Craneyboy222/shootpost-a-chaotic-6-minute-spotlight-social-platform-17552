import React from 'react';
import PropTypes from 'prop-types';

interface ChartProps {
  data: Array<{ x: string | number; y: number }>;
  title: string;
  className?: string;
}

const Chart: React.FC<ChartProps> = ({ data, title, className = '' }) => {
  return (
    <div className={`chart-container ${className}`} role="img" aria-label={title}>
      {/* Chart implementation with a library like Chart.js or D3.js */}
      <p>Chart: {title}</p>
    </div>
  );
};

Chart.propTypes = {
  data: PropTypes.array.isRequired,
  title: PropTypes.string.isRequired,
  className: PropTypes.string,
};

export default Chart;
