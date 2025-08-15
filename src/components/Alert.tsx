import React from 'react';
import { ExclamationIcon } from '@heroicons/react/solid';
import PropTypes from 'prop-types';

interface AlertProps {
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

const Alert: React.FC<AlertProps> = ({ message, type }) => {
  const baseClasses = 'flex items-center p-4 mb-4 text-sm text-white';
  const typeClasses = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-blue-500',
  };

  return (
    <div className={`${baseClasses} ${typeClasses[type]}`} role="alert" aria-live="assertive">
      <ExclamationIcon className="h-5 w-5 mr-2" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
};

Alert.propTypes = {
  message: PropTypes.string.isRequired,
  type: PropTypes.oneOf(['success', 'error', 'warning', 'info']).isRequired,
};

export default Alert;
