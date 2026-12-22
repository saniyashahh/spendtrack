import { useMemo, useState } from "react";
import type { Transaction } from "../types/transaction";

interface TransactionTableProps {
  transactions: Transaction[];
  onDelete?: (id: string) => Promise<void>;
  showControls?: boolean;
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

function TransactionTable({
  transactions,
  onDelete,
  showControls = true,
}: TransactionTableProps) {
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [currentPage, setCurrentPage] = useState(1);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const categories = useMemo(
    () => [...new Set(transactions.map((t) => t.category))].sort(),
    [transactions]
  );

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        transaction.merchant.toLowerCase().includes(searchText) ||
        (transaction.description ?? "").toLowerCase().includes(searchText);

      const matchesCategory =
        selectedCategory === "All" ||
        transaction.category === selectedCategory;

      const matchesType =
        selectedType === "All" ||
        (selectedType === "Income" && transaction.amount > 0) ||
        (selectedType === "Expense" && transaction.amount < 0);

      const transactionDate = transaction.date.slice(0, 10);

      const matchesStartDate =
        !startDate || transactionDate >= startDate;

      const matchesEndDate =
        !endDate || transactionDate <= endDate;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesType &&
        matchesStartDate &&
        matchesEndDate
      );
    });
  }, [
    transactions,
    search,
    selectedCategory,
    selectedType,
    startDate,
    endDate,
  ]);

  const sortedTransactions = useMemo(() => {
    return [...filteredTransactions].sort((a, b) => {
      const comparison =
        sortField === "amount"
          ? a.amount - b.amount
          : new Date(a.date).getTime() - new Date(b.date).getTime();

      return sortOrder === "asc" ? comparison : -comparison;
    });
  }, [filteredTransactions, sortField, sortOrder]);

  const totalPages = Math.max(
    1,
    Math.ceil(sortedTransactions.length / ITEMS_PER_PAGE)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedTransactions = sortedTransactions.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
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

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this transaction?"
    );

    if (!confirmed || !onDelete) return;

    try {
      setError("");
      setDeletingId(id);
      await onDelete(id);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to delete transaction."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSelectedType("All");
    setStartDate("");
    setEndDate("");
    setCurrentPage(1);
  };

  
  return (
    <>
      {showControls && (
        <section className="mb-6 rounded-2xl border border-[#E5E3DA] bg-white p-6">
          <div className="mb-4">
            <h2 className="text-base font-semibold text-[#25352E]">
              Filter transactions
            </h2>
            <p className="mt-1 text-sm text-[#89928B]">
              Find transactions by merchant, category, type or date.
            </p>
          </div>

          <div className="space-y-3">
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search merchant or description..."
              className="w-full rounded-lg border border-[#E5E3DA] bg-[#FAFAF7] px-4 py-3 text-sm text-[#303A36] outline-none focus:border-[#82998A]"
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setCurrentPage(1);
                }}
                className="rounded-lg border border-[#E5E3DA] bg-white px-3 py-2.5 text-sm text-[#59645D] outline-none"
              >
                <option value="All">All categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <select
                value={selectedType}
                onChange={(e) => {
                  setSelectedType(e.target.value);
                  setCurrentPage(1);
                }}
                className="rounded-lg border border-[#E5E3DA] bg-white px-3 py-2.5 text-sm text-[#59645D] outline-none"
              >
                <option value="All">All transactions</option>
                <option value="Income">Income only</option>
                <option value="Expense">Expenses only</option>
              </select>

              <input
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  setCurrentPage(1);
                }}
                aria-label="Start date"
                className="rounded-lg border border-[#E5E3DA] bg-white px-3 py-2.5 text-sm text-[#59645D] outline-none"
              />

              <input
                type="date"
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  setCurrentPage(1);
                }}
                aria-label="End date"
                className="rounded-lg border border-[#E5E3DA] bg-white px-3 py-2.5 text-sm text-[#59645D] outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              onClick={clearFilters}
              className="text-xs font-medium text-[#668B72] hover:text-[#172B27]"
            >
              Clear filters
            </button>
          </div>
        </section>
      )}

      <section className="rounded-2xl border border-[#E5E3DA] bg-white p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[#25352E]">
              {showControls ? "Transaction history" : "Recent transactions"}
            </h2>
            <p className="mt-1 text-sm text-[#89928B]">
              {showControls
                ? "Your complete transaction history"
                : "Your latest money activity"}
            </p>
          </div>

          <span className="text-xs font-medium text-[#89928B]">
            {filteredTransactions.length} records
          </span>
        </div>

        {error && (
          <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        {sortedTransactions.length === 0 ? (
          <div className="flex h-44 items-center justify-center text-sm text-[#89928B]">
            No transactions found
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-sm">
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

                    {onDelete && (
                      <th className="pb-4 text-right font-medium">
                        Action
                      </th>
                    )}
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

                      {onDelete && (
                        <td className="py-4 text-right">
                          <button
                            onClick={() => handleDelete(transaction.id)}
                            disabled={deletingId === transaction.id}
                            className="text-xs font-medium text-[#C77D5B] transition hover:text-red-700 disabled:opacity-50"
                          >
                            {deletingId === transaction.id
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#ECEDE7] pt-4">
              <p className="text-xs text-[#89928B]">
                Page {safePage} of {totalPages}
              </p>

              <div className="flex gap-2">
                <button
                  disabled={safePage === 1}
                  onClick={() => setCurrentPage((page) => page - 1)}
                  className="rounded-lg border border-[#E5E3DA] px-3 py-2 text-xs text-[#59645D] transition hover:bg-[#F5F3ED] disabled:opacity-40"
                >
                  Previous
                </button>

                <button
                  disabled={safePage === totalPages}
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
    </>
  );
}

export default TransactionTable;