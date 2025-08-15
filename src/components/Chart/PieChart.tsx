import React from 'react';
import { Pie } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';
import 'chart.js/auto';

interface PieChartProps {
  data: ChartData<'pie'>;
  options?: ChartOptions<'pie'>;
}

const PieChart: React.FC<PieChartProps> = ({ data, options }) => {
  return (
    <div role="img" aria-label="Pie chart representation" className="w-full h-full">
      <Pie data={data} options={options} />
    </div>
  );
};

export default PieChart;
