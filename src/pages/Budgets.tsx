import { useMemo, useState } from "react";

import type { Budget, NewBudget } from "../types/budget";
import type { Transaction } from "../types/transaction";

import BudgetCard from "../components/budgets/BudgetCard";
import BudgetModal from "../components/budgets/BudgetModal";

import { formatCurrency } from "../utils/transactionUtils";

interface BudgetsProps {
  budgets: Budget[];
  transactions: Transaction[];
  loading: boolean;
  error: string;
  onAddBudget: (budget: NewBudget) => Promise<unknown>;
  onUpdateBudget: (id: string, budget: NewBudget) => Promise<unknown>;
}

export default function Budgets({
  budgets,
  transactions,
  loading,
  error,
  onAddBudget,
  onUpdateBudget,
}: BudgetsProps) {
  const today = new Date();

  const [month, setMonth] = useState(today.getMonth() + 1);
  const [year, setYear] = useState(today.getFullYear());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState<Budget | undefined>();

  const categories = useMemo(
    () => [...new Set(transactions.map((item) => item.category))].sort(),
    [transactions]
  );

  const monthlyBudgets = budgets.filter(
    (budget) => budget.month === month && budget.year === year
  );

  const budgetData = useMemo(() => {
    return monthlyBudgets.map((budget) => {
      const spent = transactions
        .filter((transaction) => {
          const date = new Date(transaction.date);

          return (
            transaction.category === budget.category &&
            date.getMonth() + 1 === month &&
            date.getFullYear() === year &&
            transaction.amount < 0
          );
        })
        .reduce(
          (total, transaction) => total + Math.abs(transaction.amount),
          0
        );

      return { budget, spent };
    });
  }, [monthlyBudgets, transactions, month, year]);

  const totalBudget = monthlyBudgets.reduce(
    (total, budget) => total + budget.amount,
    0
  );

  const totalSpent = budgetData.reduce(
    (total, item) => total + item.spent,
    0
  );

  const remaining = totalBudget - totalSpent;

  const handleSaveBudget = async (budget: NewBudget) => {
    const duplicate = monthlyBudgets.find(
      (item) =>
        item.category.toLowerCase() === budget.category.toLowerCase() &&
        item.id !== editingBudget?.id
    );

    if (duplicate) {
      throw new Error("A budget already exists for this category and month.");
    }

    if (editingBudget) {
      await onUpdateBudget(editingBudget.id, budget);
    } else {
      await onAddBudget(budget);
    }

    setIsModalOpen(false);
    setEditingBudget(undefined);
  };

  const openAddModal = () => {
    setEditingBudget(undefined);
    setIsModalOpen(true);
  };

  const openEditModal = (budget: Budget) => {
    setEditingBudget(budget);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-[#25352E]">
            Monthly budget overview
          </h2>
          <p className="mt-1 text-sm text-[#89928B]">
            Plan your spending and keep track of your limits.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="rounded-lg bg-[#172B27] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#30473F]"
        >
          + Add budget
        </button>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <select
          value={month}
          onChange={(e) => setMonth(Number(e.target.value))}
          className="rounded-lg border border-[#E5E3DA] bg-white px-3 py-2.5 text-sm text-[#59645D] outline-none focus:border-[#82998A]"
        >
          {Array.from({ length: 12 }, (_, index) => (
            <option key={index + 1} value={index + 1}>
              {new Date(2000, index).toLocaleDateString("en-IN", {
                month: "long",
              })}
            </option>
          ))}
        </select>

        <select
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          className="rounded-lg border border-[#E5E3DA] bg-white px-3 py-2.5 text-sm text-[#59645D] outline-none focus:border-[#82998A]"
        >
          {Array.from(
            { length: 5 },
            (_, index) => today.getFullYear() - 2 + index
          ).map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="py-10 text-center text-sm text-[#89928B]">
          Loading budgets...
        </p>
      ) : error ? (
        <p className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </p>
      ) : (
        <>
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#172B27] p-5 text-white">
              <p className="text-sm text-[#B5C9B8]">Total budget</p>
              <p className="mt-3 text-2xl font-semibold">
                {formatCurrency(totalBudget)}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5E3DA] bg-white p-5">
              <p className="text-sm text-[#89928B]">Total spent</p>
              <p className="mt-3 text-2xl font-semibold text-[#303A36]">
                {formatCurrency(totalSpent)}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5E3DA] bg-white p-5">
              <p className="text-sm text-[#89928B]">
                {remaining >= 0 ? "Remaining" : "Over budget"}
              </p>
              <p
                className={`mt-3 text-2xl font-semibold ${
                  remaining < 0 ? "text-[#C77D5B]" : "text-[#668B72]"
                }`}
              >
                {formatCurrency(Math.abs(remaining))}
              </p>
            </div>
          </section>

          <section>
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-[#25352E]">
                Category budgets
              </h2>
              <p className="mt-1 text-sm text-[#89928B]">
                Track spending against each category limit.
              </p>
            </div>

            {budgetData.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D8DCD4] bg-white p-10 text-center">
                <h3 className="font-semibold text-[#303A36]">
                  No budgets for this month
                </h3>
                <p className="mt-2 text-sm text-[#89928B]">
                  Create your first category budget to start tracking spending.
                </p>
                <button
                  onClick={openAddModal}
                  className="mt-5 rounded-lg bg-[#172B27] px-4 py-2.5 text-sm font-medium text-white"
                >
                  Create your first budget
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {budgetData.map(({ budget, spent }) => (
                  <BudgetCard
                    key={budget.id}
                    budget={budget}
                    spent={spent}
                    onEdit={openEditModal}
                  />
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {isModalOpen && (
        <BudgetModal
          onClose={() => {
            setIsModalOpen(false);
            setEditingBudget(undefined);
          }}
          onSubmit={handleSaveBudget}
          existingBudget={editingBudget}
          categories={categories}
          month={month}
          year={year}
        />
      )}
    </div>
  );
}