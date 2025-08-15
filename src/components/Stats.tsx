import React from 'react';

interface StatsProps {
  stats: { label: string; value: number }[];
}

const Stats: React.FC<StatsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat, index) => (
        <div key={index} className="p-4 bg-white shadow rounded-lg">
          <div className="text-sm font-medium text-gray-500">{stat.label}</div>
          <div className="text-2xl font-semibold text-gray-900">{stat.value}</div>
        </div>
      ))}
    </div>
  );
};

export default Stats;