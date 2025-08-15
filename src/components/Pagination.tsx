import React from 'react';
import { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/solid';

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const [pageInput, setPageInput] = useState(currentPage.toString());

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    onPageChange(page);
    setPageInput(page.toString());
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPageInput(e.target.value);
  };

  const handleInputBlur = () => {
    const pageNumber = parseInt(pageInput, 10);
    handlePageChange(pageNumber);
  };

  return (
    <nav aria-label="Pagination Navigation" className="flex items-center justify-between">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous Page"
        className="p-2"
      >
        <ChevronLeftIcon className="w-5 h-5" />
      </button>
      <div className="flex items-center">
        <span className="mr-2">Page</span>
        <input
          type="text"
          aria-label="Page Number Input"
          value={pageInput}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          className="border rounded w-12 text-center"
        />
        <span className="ml-2">of {totalPages}</span>
      </div>
      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next Page"
        className="p-2"
      >
        <ChevronRightIcon className="w-5 h-5" />
      </button>
    </nav>
  );
};

export default Pagination;