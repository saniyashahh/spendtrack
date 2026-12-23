interface TransactionPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function TransactionPagination({
  currentPage,
  totalPages,
  onPageChange,
}: TransactionPaginationProps) {
  return (
    <div className="mt-5 flex items-center justify-between border-t border-[#ECEDE7] pt-4">
      <p className="text-xs text-[#89928B]">
        Page {currentPage} of {totalPages}
      </p>

      <div className="flex gap-2">
        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="rounded-lg border border-[#E5E3DA] px-3 py-2 text-xs text-[#59645D] transition hover:bg-[#F5F3ED] disabled:opacity-40"
        >
          Previous
        </button>

        <button
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="rounded-lg bg-[#172B27] px-3 py-2 text-xs text-white transition hover:bg-[#30473F] disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}