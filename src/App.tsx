import { useMemo, useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import SummaryCards from "./components/SummaryCards";
import SpendingChart from "./components/SpendingChart";
import MonthlyTrendChart from "./components/MonthlyTrendChart";
import TransactionTable from "./components/TransactionTable";
import AddTransactionModal from "./components/AddTransactionModal";
import Analytics from "./pages/Analytics";

import { useTransactions } from "./hooks/useTransactions";

function App() {
  const {
    transactions,
    loading,
    addTransaction,
    deleteTransaction,
  } = useTransactions();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activePage, setActivePage] = useState("Overview");

  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(transactions.map((transaction) => transaction.category)),
    ];
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const transactionDate = transaction.date.slice(0, 10);

      const matchesCategory =
        selectedCategory === "All" ||
        transaction.category === selectedCategory;

      const matchesStartDate =
        !startDate || transactionDate >= startDate;

      const matchesEndDate =
        !endDate || transactionDate <= endDate;

      return (
        matchesCategory &&
        matchesStartDate &&
        matchesEndDate
      );
    });
  }, [transactions, selectedCategory, startDate, endDate]);

  const clearFilters = () => {
    setSelectedCategory("All");
    setStartDate("");
    setEndDate("");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F3ED]">
        <p className="text-sm text-[#65716B]">
          Loading your dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F3ED]">
      <Sidebar
        activePage={activePage}
        onPageChange={setActivePage}
      />

      <main className="min-h-screen px-5 py-7 lg:ml-64 lg:px-10 lg:py-9">
        <div className="mx-auto max-w-7xl">

          <Header
            title={
              activePage === "Transactions"
                ? "Transactions"
                : activePage
            }
            onAddTransaction={() => setIsAddModalOpen(true)}
          />

          {activePage === "Overview" && (
            <>
              <section className="mb-8">
                <SummaryCards transactions={filteredTransactions} />
              </section>

              <section className="mb-8">
                <FilterBar
                  categories={categories}
                  selectedCategory={selectedCategory}
                  startDate={startDate}
                  endDate={endDate}
                  onCategoryChange={setSelectedCategory}
                  onStartDateChange={setStartDate}
                  onEndDateChange={setEndDate}
                  onClearFilters={clearFilters}
                />
              </section>

              <section className="mb-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
                <SpendingChart transactions={filteredTransactions} />
                <MonthlyTrendChart transactions={filteredTransactions} />
              </section>

              <section>
                <TransactionTable
                  transactions={filteredTransactions}
                  showControls={false}
                />
              </section>
            </>
          )}

          {activePage === "Transactions" && (
            <section>
              <TransactionTable
                transactions={transactions}
                onDelete={deleteTransaction}
                showControls={true}
              />
            </section>
          )}

          {activePage === "Analytics" && (
            <Analytics transactions={transactions} />
          )}

        </div>
      </main>

      {isAddModalOpen && (
        <AddTransactionModal
          onClose={() => setIsAddModalOpen(false)}
          onSubmit={addTransaction}
        />
      )}
    </div>
  );
}

export default App;
