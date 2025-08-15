import React from 'react';
import PropTypes from 'prop-types';

interface ReviewProps {
  user: string;
  comment: string;
  rating: number;
}

const Review: React.FC<ReviewProps> = ({ user, comment, rating }) => {
  return (
    <div className="border p-4 rounded-lg">
      <div className="flex items-center mb-2">
        <strong className="mr-2">{user}</strong>
        <span className="text-yellow-500">{'★'.repeat(rating)}</span>
        <span className="text-gray-400">{'★'.repeat(5 - rating)}</span>
      </div>
      <p>{comment}</p>
    </div>
  );
};

Review.propTypes = {
  user: PropTypes.string.isRequired,
  comment: PropTypes.string.isRequired,
  rating: PropTypes.number.isRequired,
};

export default Review;
