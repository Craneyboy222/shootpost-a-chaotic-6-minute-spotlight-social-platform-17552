import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal' }) => {
  const classes = orientation === 'vertical' ? 'h-full w-px bg-gray-300' : 'w-full h-px bg-gray-300';

  return <div className={classes} role="separator" aria-orientation={orientation} />;
};

export default Divider;
