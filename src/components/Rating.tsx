import React from 'react';

interface RatingProps {
  value: number;
  onChange: (value: number) => void;
}

const Rating: React.FC<RatingProps> = ({ value, onChange }) => {
  return (
    <div className="rating">
      {[1, 2, 3, 4, 5].map(rating => (
        <button
          key={rating}
          onClick={() => onChange(rating)}
          aria-label={`Rate ${rating} stars`}
          className={`star ${value >= rating ? 'filled' : ''}`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default Rating;