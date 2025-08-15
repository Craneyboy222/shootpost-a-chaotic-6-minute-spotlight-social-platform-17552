import React from 'react';
import PropTypes from 'prop-types';

interface CalendarProps {
  selectedDate: Date;
  onChange: (date: Date) => void;
  className?: string;
}

const Calendar: React.FC<CalendarProps> = ({ selectedDate, onChange, className = '' }) => {
  return (
    <div className={`calendar-container ${className}`} role="application">
      {/* Calendar logic with a library like React Calendar */}
      <p>Calendar with selected date: {selectedDate.toDateString()}</p>
    </div>
  );
};

Calendar.propTypes = {
  selectedDate: PropTypes.instanceOf(Date).isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default Calendar;
