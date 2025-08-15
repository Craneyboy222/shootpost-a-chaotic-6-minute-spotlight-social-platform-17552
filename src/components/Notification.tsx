import React from 'react';
import PropTypes from 'prop-types';

interface NotificationProps {
  title: string;
  message: string;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, onClose }) => {
  return (
    <div className="fixed top-4 right-4 bg-white shadow-lg rounded-lg overflow-hidden">
      <div className="p-4 border-b">
        <h4 className="text-lg font-semibold">{title}</h4>
      </div>
      <div className="p-4">
        <p>{message}</p>
      </div>
      <button onClick={onClose} className="w-full text-center py-2 bg-blue-500 text-white">
        Close
      </button>
    </div>
  );
};

Notification.propTypes = {
  title: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default Notification;
