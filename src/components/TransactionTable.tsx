import { useState } from "react";
import type { Transaction } from "../types/transaction";

import { useTransactionFilters } from "../hooks/useTransactionFilters";
import TransactionFilters from "./transactions/TransactionFilters";
import TransactionList from "./transactions/TransactionList";
import TransactionPagination from "./transactions/TransactionPagination";

interface TransactionTableProps {
  transactions: Transaction[];
  onDelete?: (id: string) => Promise<void>;
  showControls?: boolean;
}

function TransactionTable({
  transactions,
  onDelete,
  showControls = true,
}: TransactionTableProps) {
  const filters = useTransactionFilters(transactions);

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleDelete = async (id: string) => {
    if (!onDelete) return;

    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this transaction?"
    );

    if (!confirmed) return;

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

  return (
    <>
      {showControls && (
        <TransactionFilters
          search={filters.search}
          onSearchChange={(value) => {
            filters.setSearch(value);
            filters.setCurrentPage(1);
          }}
          categories={filters.categories}
          selectedCategory={filters.selectedCategory}
          onCategoryChange={(value) => {
            filters.setSelectedCategory(value);
            filters.setCurrentPage(1);
          }}
          selectedType={filters.selectedType}
          onTypeChange={(value) => {
            filters.setSelectedType(value);
            filters.setCurrentPage(1);
          }}
          startDate={filters.startDate}
          onStartDateChange={(value) => {
            filters.setStartDate(value);
            filters.setCurrentPage(1);
          }}
          endDate={filters.endDate}
          onEndDateChange={(value) => {
            filters.setEndDate(value);
            filters.setCurrentPage(1);
          }}
          resultCount={filters.filteredTransactions.length}
          onClear={filters.clearFilters}
        />
      )}

      <section className="rounded-2xl border border-[#E5E3DA] bg-white p-5 sm:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[#25352E]">
              {showControls ? "Transaction history" : "Recent transactions"}
            </h2>

            <p className="mt-1 text-sm text-[#89928B]">
              {showControls
                ? "Manage your income and expenses."
                : "Your latest money activity."}
            </p>
          </div>

          <span className="text-xs font-medium text-[#89928B]">
            {showControls
              ? `${filters.filteredTransactions.length} records`
              : `${filters.sortedTransactions.length} records`}
          </span>
        </div>

        {error && (
          <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        <TransactionList
          transactions={
            showControls
              ? filters.paginatedTransactions
              : filters.sortedTransactions
          }
          showControls={showControls}
          onDelete={onDelete ? handleDelete : undefined}
          deletingId={deletingId}
          onSort={filters.handleSort}
          sortIndicator={filters.sortIndicator}
        />

        {showControls && filters.sortedTransactions.length > 0 && (
          <TransactionPagination
            currentPage={filters.safePage}
            totalPages={filters.totalPages}
            onPageChange={filters.setCurrentPage}
          />
        )}
      </section>
    </>
  );
}

export default TransactionTable;