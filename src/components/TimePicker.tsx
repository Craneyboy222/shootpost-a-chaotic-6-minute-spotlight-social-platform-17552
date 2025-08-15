import React from 'react';
import PropTypes from 'prop-types';

interface TimePickerProps {
  selectedTime: string;
  onChange: (time: string) => void;
  className?: string;
}

const TimePicker: React.FC<TimePickerProps> = ({ selectedTime, onChange, className = '' }) => {
  return (
    <input
      type="time"
      value={selectedTime}
      onChange={(e) => onChange(e.target.value)}
      className={`form-input ${className}`}
    />
  );
};

TimePicker.propTypes = {
  selectedTime: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default TimePicker;
