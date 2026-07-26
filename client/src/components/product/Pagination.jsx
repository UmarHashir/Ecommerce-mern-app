const Pagination = ({
  currentPage,
  totalProducts,
  resultPerPage,
  setPage,
}) => {
  const totalPages = Math.ceil(
    totalProducts / resultPerPage
  );

  if (totalPages <= 1) return null;

  const pages = [];

  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
  } else {
    pages.push(1);

    if (currentPage > 3) {
      pages.push("...");
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(
      totalPages - 1,
      currentPage + 1
    );

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 2) {
      pages.push("...");
    }

    pages.push(totalPages);
  }

  return (
    <div className="mt-14 flex flex-wrap items-center justify-center gap-3">

      <button
        disabled={currentPage === 1}
        onClick={() => setPage(currentPage - 1)}
        className="rounded-xl border border-gray-300 px-5 py-3 font-medium transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
      >
        ← Previous
      </button>

      {pages.map((page, index) =>
        page === "..." ? (
          <span
            key={index}
            className="px-2 text-gray-500"
          >
            ...
          </span>
        ) : (
          <button
            key={page}
            onClick={() => setPage(page)}
            className={`h-11 w-11 rounded-xl font-semibold transition ${
              currentPage === page
                ? "bg-blue-600 text-white shadow-lg"
                : "border border-gray-300 hover:bg-blue-50 hover:border-blue-500"
            }`}
          >
            {page}
          </button>
        )
      )}

      <button
        disabled={currentPage === totalPages}
        onClick={() => setPage(currentPage + 1)}
        className="rounded-xl border border-gray-300 px-5 py-3 font-medium transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next →
      </button>

    </div>
  );
};

export default Pagination;