interface FilterBarProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  startDate: string;
  endDate: string;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
  onClearFilters: () => void;
}

const inputClass =
  "w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none";

function FilterBar({
  categories,
  selectedCategory,
  onCategoryChange,
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  onClearFilters,
}: FilterBarProps) {
  return (
    <div className="mb-6 rounded-xl bg-white p-5 shadow">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end">
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-end lg:gap-6">

          <div className="w-full lg:w-auto">
            <label className="mb-2 block text-sm font-medium text-gray-600">
              Category
            </label>

            <select
              className={`${inputClass} cursor-pointer`}
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
            >
              <option value="All">All Categories</option>

            {categories
              .filter((category) => category !== "All")
              .map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="w-full lg:w-auto">
            <label className="mb-2 block text-sm font-medium text-gray-600">
              From
            </label>

            <input
              type="date"
              value={startDate}
              onChange={(e) => onStartDateChange(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="w-full lg:w-auto">
            <label className="mb-2 block text-sm font-medium text-gray-600">
              To
            </label>

            <input
              type="date"
              value={endDate}
              onChange={(e) => onEndDateChange(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <button
          onClick={onClearFilters}
          className="w-full rounded-lg border px-5 py-2 font-medium transition hover:bg-gray-50 lg:ml-auto lg:w-auto"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
}

export default FilterBar;