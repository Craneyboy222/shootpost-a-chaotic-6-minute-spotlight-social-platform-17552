
import React from 'react';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

const Loading: React.FC = () => {
  return (
    <div role="status" aria-live="polite" className="flex justify-center items-center py-4">
      <AiOutlineLoading3Quarters className="animate-spin text-2xl text-gray-600" />
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default Loading;
