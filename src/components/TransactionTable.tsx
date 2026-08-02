import { useMemo, useState } from "react";
import type { Transaction } from "../types/transaction";

interface TransactionTableProps {
  transactions: Transaction[];
}

type SortField = "date" | "amount";
type SortOrder = "asc" | "desc";

const ITEMS_PER_PAGE = 15;

const formatCurrency = (amount: number) =>
  `${amount < 0 ? "-₹" : "₹"}${Math.abs(amount).toLocaleString(
    "en-IN",
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  )}`;

const parseDate = (date: string) =>
  new Date(date.split("-").reverse().join("-")).getTime();

function TransactionTable({
  transactions,
}: TransactionTableProps) {
  const [sortField, setSortField] =
    useState<SortField>("date");
  const [sortOrder, setSortOrder] =
    useState<SortOrder>("desc");
  const [currentPage, setCurrentPage] =
    useState(1);

  const sortedTransactions = useMemo(() => {
    return [...transactions].sort((a, b) => {
      if (sortField === "amount") {
        return sortOrder === "asc"
          ? a.amount - b.amount
          : b.amount - a.amount;
      }

      return sortOrder === "asc"
        ? parseDate(a.date) - parseDate(b.date)
        : parseDate(b.date) - parseDate(a.date);
    });
  }, [transactions, sortField, sortOrder]);

  const totalPages = Math.ceil(
    sortedTransactions.length / ITEMS_PER_PAGE
  );

  const paginatedTransactions =
    sortedTransactions.slice(
      (currentPage - 1) * ITEMS_PER_PAGE,
      currentPage * ITEMS_PER_PAGE
    );

  const handleSort = (field: SortField) => {
    setCurrentPage(1);

    if (sortField === field) {
      setSortOrder((prev) =>
        prev === "asc" ? "desc" : "asc"
      );
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const getArrow = (field: SortField) =>
    sortField === field
      ? sortOrder === "asc"
        ? " ▲"
        : " ▼"
      : "";

  const pages: (number | string)[] = [];

  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);

    if (currentPage > 4) pages.push("...");

    for (
      let i = Math.max(2, currentPage - 1);
      i <= Math.min(totalPages - 1, currentPage + 1);
      i++
    ) {
      pages.push(i);
    }

    if (currentPage < totalPages - 3)
      pages.push("...");

    pages.push(totalPages);
  }

  if (sortedTransactions.length === 0) {
    return (
      <div className="rounded-xl bg-white p-4 shadow md:p-6">
        <h2 className="mb-4 text-xl font-semibold">
          Transactions
        </h2>

        <div className="flex h-48 flex-col items-center justify-center text-center">
          <p className="text-lg font-semibold text-gray-600">
            No transactions found
          </p>

          <p className="mt-2 text-sm text-gray-500">
            Try changing the selected category or
            date range.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white p-4 shadow md:p-6">
      <h2 className="mb-4 text-xl font-semibold">
        Transactions
      </h2>

      <div className="overflow-x-auto rounded-lg">
        <table className="min-w-[700px] w-full">
          <thead>
            <tr className="border-b bg-gray-100">
              <th
                onClick={() => handleSort("date")}
                className="cursor-pointer p-3 text-left hover:bg-gray-200"
              >
                Date{getArrow("date")}
              </th>

              <th className="p-3 text-left">
                Category
              </th>

              <th className="p-3 text-left">
                Merchant
              </th>

              <th
                onClick={() =>
                  handleSort("amount")
                }
                className="cursor-pointer p-3 text-right hover:bg-gray-200"
              >
                Amount{getArrow("amount")}
              </th>
            </tr>
          </thead>

          <tbody>
            {paginatedTransactions.map(
              (transaction, index) => (
                <tr
                  key={`${transaction.id}-${index}`}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="whitespace-nowrap p-3">
                    {transaction.date}
                  </td>

                  <td className="whitespace-nowrap p-3">
                    {transaction.category}
                  </td>

                  <td className="whitespace-nowrap p-3">
                    {transaction.merchant}
                  </td>

                  <td
                    className={`p-3 text-right font-semibold ${
                      transaction.amount < 0
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    {formatCurrency(
                      transaction.amount
                    )}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-center text-sm text-gray-500 lg:text-left">
          Showing{" "}
          {(currentPage - 1) * ITEMS_PER_PAGE + 1}
          –
          {Math.min(
            currentPage * ITEMS_PER_PAGE,
            sortedTransactions.length
          )}{" "}
          of {sortedTransactions.length} transactions
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage((p) => p - 1)
            }
            className="rounded-md border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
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
                onClick={() =>
                  setCurrentPage(page as number)
                }
                className={`h-9 w-9 rounded-md text-sm ${
                  currentPage === page
                    ? "bg-blue-600 text-white"
                    : "border hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            )
          )}

          <button
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage((p) => p + 1)
            }
            className="rounded-md border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default TransactionTable;