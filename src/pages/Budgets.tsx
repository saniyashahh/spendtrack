
import { useMemo, useState } from "react";

import type { Budget, NewBudget } from "../types/budget";
import type { Transaction } from "../types/transaction";

import BudgetCard from "../components/budgets/BudgetCard";
import BudgetModal from "../components/budgets/BudgetModal";

interface BudgetsProps {
  budgets: Budget[];
  transactions: Transaction[];
  loading: boolean;
  error: string;
  onAddBudget: (budget: NewBudget) => Promise<unknown>;
  onUpdateBudget: (id: string, budget: NewBudget) => Promise<unknown>;
  onDeleteBudget: (id: string) => Promise<unknown>;
}

const formatAmount = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function Budgets({
  budgets,
  transactions,
  loading,
  error,
  onAddBudget,
  onUpdateBudget,
  onDeleteBudget,
}: BudgetsProps) {
  const today = new Date();
  const currentYear = today.getFullYear();
  const maximumYear = currentYear + 1;

  const [month, setMonth] = useState(today.getMonth() + 1);
  const [year, setYear] = useState(currentYear);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState<Budget | undefined>();
  const [deletingBudgetId, setDeletingBudgetId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState("");

  const isPreviousYear = year < currentYear;
  const canManageBudgets = year >= currentYear && year <= maximumYear;

  // Include every year with existing budgets, plus the current and next year.
  const years = useMemo(() => {
    const earliestBudgetYear = budgets.length
      ? Math.min(...budgets.map((budget) => budget.year))
      : currentYear - 3;

    const firstYear = Math.min(currentYear - 3, earliestBudgetYear);

    return Array.from(
      { length: maximumYear - firstYear + 1 },
      (_, index) => maximumYear - index
    );
  }, [budgets, currentYear, maximumYear]);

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
    if (!canManageBudgets) {
      throw new Error("Previous-year budgets cannot be modified.");
    }

    if (budget.year > maximumYear) {
      throw new Error(`You can only create budgets up to ${maximumYear}.`);
    }

    const duplicate = monthlyBudgets.find(
      (item) =>
        item.category.toLowerCase() === budget.category.toLowerCase() &&
        item.id !== editingBudget?.id
    );

    if (duplicate) {
      throw new Error("A budget already exists for this category and month.");
    }

    if (editingBudget) {
      if (editingBudget.year < currentYear) {
        throw new Error("Previous-year budgets cannot be edited.");
      }

      await onUpdateBudget(editingBudget.id, budget);
    } else {
      await onAddBudget(budget);
    }

    setIsModalOpen(false);
    setEditingBudget(undefined);
  };

  const handleDeleteBudget = async (budget: Budget) => {
    if (budget.year < currentYear) return;

    const confirmed = window.confirm(
      `Delete the ${budget.category} budget for ${budget.month}/${budget.year}?`
    );

    if (!confirmed) return;

    setDeletingBudgetId(budget.id);
    setDeleteError("");

    try {
      await onDeleteBudget(budget.id);
    } catch (err) {
      setDeleteError(
        err instanceof Error ? err.message : "Failed to delete budget."
      );
    } finally {
      setDeletingBudgetId(null);
    }
  };

  const openAddModal = () => {
    if (!canManageBudgets) return;

    setEditingBudget(undefined);
    setIsModalOpen(true);
  };

  const openEditModal = (budget: Budget) => {
    if (budget.year < currentYear) return;

    setEditingBudget(budget);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-7">
      {/* Monthly summary */}
      <section className="overflow-hidden rounded-2xl bg-[#172B27] p-6 text-white sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-[#B5C9B8]">
              Monthly budget
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              {formatAmount(totalBudget)}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="rounded-lg border border-white/20 bg-[#263D34] px-3 py-2.5 text-sm text-white [color-scheme:dark] outline-none focus:border-[#B5C9B8]"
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
              className="rounded-lg border border-white/20 bg-[#263D34] px-3 py-2.5 text-sm text-white [color-scheme:dark] outline-none focus:border-[#B5C9B8]"
            >
              {years.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-5 border-t border-white/15 pt-5 sm:grid-cols-3">
          <div>
            <p className="text-xs text-[#B5C9B8]">Spent</p>
            <p className="mt-1.5 text-lg font-semibold">
              {formatAmount(totalSpent)}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#B5C9B8]">
              {remaining >= 0 ? "Available" : "Over budget"}
            </p>
            <p
              className={`mt-1.5 text-lg font-semibold ${
                remaining < 0 ? "text-[#E6A18A]" : "text-[#D0E0D0]"
              }`}
            >
              {formatAmount(Math.abs(remaining))}
            </p>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className="text-xs text-[#B5C9B8]">Categories</p>
            <p className="mt-1.5 text-lg font-semibold">
              {monthlyBudgets.length}
            </p>
          </div>
        </div>
      </section>

      {/* Category budgets */}
      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[#25352E]">
              Category budgets
            </h2>
            <p className="mt-1 text-sm text-[#929A93]">
              {monthlyBudgets.length} categories
            </p>
          </div>

          {canManageBudgets && (
            <button
              type="button"
              onClick={openAddModal}
              className="rounded-xl bg-[#172B27] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#30473F]"
            >
              + Add budget
            </button>
          )}
        </div>

        {isPreviousYear && (
          <div className="mb-5 rounded-xl border border-[#E8E7DF] bg-[#F5F3ED] px-4 py-3 text-sm text-[#65716B]">
            You are viewing historical budgets. Previous-year budgets are read-only.
          </div>
        )}

        {year === maximumYear && (
          <div className="mb-5 rounded-xl border border-[#E8E7DF] bg-[#F5F3ED] px-4 py-3 text-sm text-[#65716B]">
            You are viewing next year's budgets.
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl border border-[#E8E7DF] bg-white py-14 text-center text-sm text-[#929A93]">
            Loading budgets...
          </div>
        ) : error ? (
          <div className="rounded-xl bg-[#F9EFEC] p-4 text-sm text-[#B7654F]">
            {error}
          </div>
        ) : (
          <>
            {deleteError && (
              <p className="mb-4 rounded-xl bg-[#F9EFEC] p-3 text-sm text-[#B7654F]">
                {deleteError}
              </p>
            )}

            {budgetData.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D8DCD4] bg-white px-6 py-16 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF3EE] text-xl text-[#668B72]">
                  +
                </div>

                <h3 className="mt-4 font-semibold text-[#303A36]">
                  No budgets yet
                </h3>

                <p className="mt-1 text-sm text-[#929A93]">
                  {isPreviousYear
                    ? "There are no saved budgets for this month."
                    : "Create a budget to start tracking this month."}
                </p>

                {canManageBudgets && (
                  <button
                    type="button"
                    onClick={openAddModal}
                    className="mt-5 rounded-xl bg-[#172B27] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#30473F]"
                  >
                    Create budget
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {budgetData.map(({ budget, spent }) => (
                  <BudgetCard
                    key={budget.id}
                    budget={budget}
                    spent={spent}
                    onEdit={openEditModal}
                    onDelete={handleDeleteBudget}
                    deleting={deletingBudgetId === budget.id}
                    canEdit={budget.year >= currentYear}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </section>

      {isModalOpen && canManageBudgets && (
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
