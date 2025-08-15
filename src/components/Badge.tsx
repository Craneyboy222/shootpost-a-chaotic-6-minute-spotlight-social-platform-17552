import React from 'react';

type BadgeProps = {
  text: string;
  color?: string;
};

const Badge: React.FC<BadgeProps> = ({ text, color = 'blue' }) => {
  return (
    <span
      className={`inline-block bg-${color}-200 text-${color}-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded`}
      aria-label="Badge"
    >
      {text}
    </span>
  );
};

export default Badge;