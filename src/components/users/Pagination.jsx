const Pagination = ({ currentPage, totalPages, setCurrentPage }) => {
  return (
    <div className="flex items-center gap-4">
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage((prev) => prev - 1)}
        className="px-4 py-2 rounded-lg border bg-white disabled:opacity-50"
      >
        Prev
      </button>

      <span className="font-medium text-gray-700">
        {currentPage} / {totalPages}
      </span>

      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage((prev) => prev + 1)}
        className="px-4 py-2 rounded-lg border bg-white disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;