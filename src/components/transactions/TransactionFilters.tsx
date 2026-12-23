import type { TransactionType } from "../../hooks/useTransactionFilters";

interface TransactionFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  selectedType: TransactionType;
  onTypeChange: (value: TransactionType) => void;
  startDate: string;
  onStartDateChange: (value: string) => void;
  endDate: string;
  onEndDateChange: (value: string) => void;
  resultCount: number;
  onClear: () => void;
}

export default function TransactionFilters({
  search,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  selectedType,
  onTypeChange,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
  resultCount,
  onClear,
}: TransactionFiltersProps) {
  return (
    <section className="mb-6 rounded-2xl border border-[#E5E3DA] bg-white p-5">
      <div className="mb-5">
        <h2 className="font-semibold text-[#25352E]">
          Find transactions
        </h2>
      </div>

      <div className="space-y-3">
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search merchant or description..."
          aria-label="Search transactions"
          className="w-full rounded-lg border border-[#E5E3DA] bg-[#FAFAF7] px-4 py-3 text-sm text-[#303A36] outline-none transition focus:border-[#82998A]"
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            aria-label="Filter by category"
            className="rounded-lg border border-[#E5E3DA] bg-white px-3 py-2.5 text-sm text-[#59645D] outline-none focus:border-[#82998A]"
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
            onChange={(e) =>
              onTypeChange(e.target.value as TransactionType)
            }
            aria-label="Filter by transaction type"
            className="rounded-lg border border-[#E5E3DA] bg-white px-3 py-2.5 text-sm text-[#59645D] outline-none focus:border-[#82998A]"
          >
            <option value="All">All transactions</option>
            <option value="Income">Income only</option>
            <option value="Expense">Expenses only</option>
          </select>

          <input
            type="date"
            value={startDate}
            max={endDate || undefined}
            onChange={(e) => onStartDateChange(e.target.value)}
            aria-label="Start date"
            className="rounded-lg border border-[#E5E3DA] bg-white px-3 py-2.5 text-sm text-[#59645D] outline-none focus:border-[#82998A]"
          />

          <input
            type="date"
            value={endDate}
            min={startDate || undefined}
            onChange={(e) => onEndDateChange(e.target.value)}
            aria-label="End date"
            className="rounded-lg border border-[#E5E3DA] bg-white px-3 py-2.5 text-sm text-[#59645D] outline-none focus:border-[#82998A]"
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-xs text-[#89928B]">
          {resultCount} matching records
        </p>

        <button
          onClick={onClear}
          className="text-xs font-medium text-[#668B72] transition hover:text-[#172B27]"
        >
          Clear filters
        </button>
      </div>
    </section>
  );
}