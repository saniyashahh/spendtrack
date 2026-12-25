
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import TransactionTable from "./components/TransactionTable";
import AddTransactionModal from "./components/AddTransactionModal";

import Analytics from "./pages/Analytics";
import Budgets from "./pages/Budgets";

import { useTransactions } from "./hooks/useTransactions";
import { useBudgets } from "./hooks/useBudgets";

function App() {
  const {
    transactions,
    loading,
    addTransaction,
    deleteTransaction,
  } = useTransactions();

  const {
    budgets,
    loading: budgetsLoading,
    error: budgetsError,
    addBudget,
    updateBudget,
    deleteBudget,
  } = useBudgets();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activePage, setActivePage] = useState("Overview");

  const recentTransactions = transactions.slice(0, 5);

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
            title={activePage}
            onAddTransaction={() => setIsAddModalOpen(true)}
            showAddTransaction={activePage !== "Budgets"}
          />

          {activePage === "Overview" && (
            <>
              <section className="mb-8">
                <SummaryCards transactions={transactions} />
              </section>

              <section>
                <TransactionTable
                  transactions={recentTransactions}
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
                showControls
              />
            </section>
          )}

          {activePage === "Analytics" && (
            <Analytics transactions={transactions} />
          )}

          {activePage === "Budgets" && (
            <Budgets
              budgets={budgets}
              transactions={transactions}
              loading={budgetsLoading}
              error={budgetsError}
              onAddBudget={addBudget}
              onUpdateBudget={updateBudget}
              onDeleteBudget={deleteBudget}
            />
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
