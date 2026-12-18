import { useMemo, useState } from "react";
import { useBackendStatus } from "./hooks/useBackendStatus";

import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import SummaryCards from "./components/SummaryCards";
import SpendingChart from "./components/SpendingChart";
import MonthlyTrendChart from "./components/MonthlyTrendChart";
import TransactionTable from "./components/TransactionTable";

import { useTransactions } from "./hooks/useTransactions";

function App() {
  const backendStatus = useBackendStatus();
  const { transactions, loading } = useTransactions();

  const [selectedCategory, setSelectedCategory] =
    useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const clearFilters = () => {
    setSelectedCategory("All");
    setStartDate("");
    setEndDate("");
  };

  const categories = useMemo(
    () =>
      [...new Set(transactions.map((t) => t.category))].sort(),
    [transactions]
  );

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      if (
        selectedCategory !== "All" &&
        transaction.category !== selectedCategory
      ) {
        return false;
      }

      const [day, month, year] =
        transaction.date.split("-");

      const date = `${year}-${month}-${day}`;

      if (startDate && date < startDate) return false;
      if (endDate && date > endDate) return false;

      return true;
    });
  }, [
    transactions,
    selectedCategory,
    startDate,
    endDate,
  ]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <h1 className="text-2xl font-semibold">
          Loading transactions...
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-gray-100">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-6 md:px-6 xl:px-10">
        <Header />

        <p className="mb-4 text-sm text-gray-500">
          Backend: {backendStatus}
        </p>

        <SummaryCards
          transactions={filteredTransactions}
        />

        <FilterBar
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
          onClearFilters={clearFilters}
        />

        <div className="mb-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
          <SpendingChart
            transactions={filteredTransactions}
          />

          <MonthlyTrendChart
            transactions={filteredTransactions}
          />
        </div>

        <TransactionTable
          key={`${selectedCategory}-${startDate}-${endDate}`}
          transactions={filteredTransactions}
        />
      </div>
    </div>
  );
}

export default App;