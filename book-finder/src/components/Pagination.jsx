import React from "react";

function Pagination({ currentPage, onPageChange }) {
  const handlePrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    onPageChange(currentPage + 1);
  };

  return (
    <div className="flex justify-center items-center gap-4 mt-6">
      <button
        onClick={handlePrev}
        disabled={currentPage === 1}
        className={`px-4 py-2 rounded-lg text-white transition ${
          currentPage === 1
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-indigo-600 hover:bg-indigo-700"
        }`}
      >
        ⬅️ Previous
      </button>

      <span className="font-medium text-gray-700">
        Page {currentPage}
      </span>

      <button
        onClick={handleNext}
        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
      >
        Next ➡️
      </button>
    </div>
  );
}

export default Pagination;