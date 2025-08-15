import React from 'react';
import PropTypes from 'prop-types';

interface IconProps {
  icon: React.ReactNode;
  label: string;
}

const Icon: React.FC<IconProps> = ({ icon, label }) => {
  return (
    <span role="img" aria-label={label} className="inline-block">
      {icon}
    </span>
  );
};

Icon.propTypes = {
  icon: PropTypes.node.isRequired,
  label: PropTypes.string.isRequired,
};

export default Icon;
