import { useMemo, useState } from "react";
import type { Transaction } from "../types/transaction";

interface TransactionTableProps {
  transactions: Transaction[];
}

type SortField = "date" | "amount";
type SortOrder = "asc" | "desc";

const ITEMS_PER_PAGE = 8;

const formatCurrency = (amount: number) =>
  `${amount < 0 ? "-₹" : "+₹"}${Math.abs(amount).toLocaleString(
    "en-IN",
    { maximumFractionDigits: 0 }
  )}`;

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

function TransactionTable({ transactions }: TransactionTableProps) {
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [currentPage, setCurrentPage] = useState(1);

  const sortedTransactions = useMemo(() => {
    return [...transactions].sort((a, b) => {
      const comparison =
        sortField === "amount"
          ? a.amount - b.amount
          : new Date(a.date).getTime() - new Date(b.date).getTime();

      return sortOrder === "asc" ? comparison : -comparison;
    });
  }, [transactions, sortField, sortOrder]);

  const totalPages = Math.ceil(
    sortedTransactions.length / ITEMS_PER_PAGE
  );

  const paginatedTransactions = sortedTransactions.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleSort = (field: SortField) => {
    setCurrentPage(1);

    if (sortField === field) {
      setSortOrder((previous) =>
        previous === "asc" ? "desc" : "asc"
      );
    } else {
      setSortField(field);
      setSortOrder("desc");
    }
  };

  const sortIndicator = (field: SortField) =>
    sortField === field
      ? sortOrder === "asc" ? " ↑" : " ↓"
      : "";

  return (
    <section className="rounded-2xl border border-[#E5E3DA] bg-white p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-[#25352E]">
            Recent transactions
          </h2>
          <p className="mt-1 text-sm text-[#89928B]">
            Your latest money activity
          </p>
        </div>

        <span className="text-xs font-medium text-[#89928B]">
          {transactions.length} records
        </span>
      </div>

      {sortedTransactions.length === 0 ? (
        <div className="flex h-44 items-center justify-center text-sm text-[#89928B]">
          No transactions found
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm">
              <thead>
                <tr className="border-b border-[#ECEDE7] text-left text-xs text-[#89928B]">
                  <th className="pb-4 font-medium">
                    <button onClick={() => handleSort("date")}>
                      Date{sortIndicator("date")}
                    </button>
                  </th>

                  <th className="pb-4 font-medium">Transaction</th>
                  <th className="pb-4 font-medium">Category</th>

                  <th className="pb-4 text-right font-medium">
                    <button onClick={() => handleSort("amount")}>
                      Amount{sortIndicator("amount")}
                    </button>
                  </th>
                </tr>
              </thead>

              <tbody>
                {paginatedTransactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="border-b border-[#F0F0EB] last:border-0 hover:bg-[#FAFAF7]"
                  >
                    <td className="whitespace-nowrap py-4 text-[#89928B]">
                      {formatDate(transaction.date)}
                    </td>

                    <td className="py-4">
                      <p className="font-medium text-[#303A36]">
                        {transaction.merchant}
                      </p>
                      {transaction.description && (
                        <p className="mt-1 text-xs text-[#A0A79F]">
                          {transaction.description}
                        </p>
                      )}
                    </td>

                    <td className="py-4">
                      <span className="rounded-lg bg-[#F1F2ED] px-3 py-1.5 text-xs text-[#59645D]">
                        {transaction.category}
                      </span>
                    </td>

                    <td
                      className={`whitespace-nowrap py-4 text-right font-semibold ${
                        transaction.amount < 0
                          ? "text-[#C77D5B]"
                          : "text-[#668B72]"
                      }`}
                    >
                      {formatCurrency(transaction.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#ECEDE7] pt-4">
            <p className="text-xs text-[#89928B]">
              Page {currentPage} of {totalPages}
            </p>

            <div className="flex gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((page) => page - 1)}
                className="rounded-lg border border-[#E5E3DA] px-3 py-2 text-xs text-[#59645D] transition hover:bg-[#F5F3ED] disabled:opacity-40"
              >
                Previous
              </button>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((page) => page + 1)}
                className="rounded-lg bg-[#172B27] px-3 py-2 text-xs text-white transition hover:bg-[#30473F] disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default TransactionTable;