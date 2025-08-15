import React from 'react';
import PropTypes from 'prop-types';

interface DatePickerProps {
  selectedDate: Date;
  onChange: (date: Date) => void;
  className?: string;
}

const DatePicker: React.FC<DatePickerProps> = ({ selectedDate, onChange, className = '' }) => {
  return (
    <input
      type="date"
      value={selectedDate.toISOString().split('T')[0]}
      onChange={(e) => onChange(new Date(e.target.value))}
      className={`form-input ${className}`}
    />
  );
};

DatePicker.propTypes = {
  selectedDate: PropTypes.instanceOf(Date).isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default DatePicker;
