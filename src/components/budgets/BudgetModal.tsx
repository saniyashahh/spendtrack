
import { useState } from "react";
import type { FormEvent } from "react";
import type { Budget, NewBudget } from "../../types/budget";

interface BudgetModalProps {
  onClose: () => void;
  onSubmit: (budget: NewBudget) => Promise<unknown>;
  existingBudget?: Budget;
  categories: string[];
  month: number;
  year: number;
}

const monthNames = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December",
];

export default function BudgetModal({
  onClose,
  onSubmit,
  existingBudget,
  categories,
  month,
  year,
}: BudgetModalProps) {
  const [category, setCategory] = useState(
    existingBudget?.category ?? ""
  );

  const [amount, setAmount] = useState(
    existingBudget?.amount.toString() ?? ""
  );

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const currentYear = new Date().getFullYear();
  const maximumYear = currentYear + 1;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const numericAmount = Number(amount);

    if (year < currentYear) {
      setError("Previous-year budgets cannot be modified.");
      return;
    }

    if (year > maximumYear) {
      setError(`Budgets can only be created up to ${maximumYear}.`);
      return;
    }

    if (!category.trim()) {
      setError("Please select or enter a category.");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await onSubmit({
        category: category.trim(),
        amount: numericAmount,
        month,
        year,
      });

      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save budget."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101C18]/45 px-4 py-6 backdrop-blur-[3px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }}
    >
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#E8E7DF] bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#F0F0EB] px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold text-[#172B27]">
              {existingBudget ? "Edit budget" : "New budget"}
            </h2>

            <p className="mt-1 text-sm text-[#929A93]">
              {monthNames[month - 1]} {year}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-full text-xl text-[#89928B] transition hover:bg-[#F2F3EE] hover:text-[#172B27] disabled:opacity-50"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6">
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#65716B]">
              Category
            </label>

            <input
              list="budget-categories"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Choose a category"
              required
              className="w-full rounded-xl border border-[#E5E7E0] bg-[#FCFCFA] px-4 py-3 text-sm text-[#303A36] outline-none transition placeholder:text-[#A6ADA6] focus:border-[#82998A] focus:bg-white focus:ring-2 focus:ring-[#82998A]/10"
            />

            <datalist id="budget-categories">
              {categories.map((item) => (
                <option key={item} value={item} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#65716B]">
              Spending limit
            </label>

            <div className="flex items-center rounded-xl border border-[#E5E7E0] bg-[#FCFCFA] px-4 transition focus-within:border-[#82998A] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#82998A]/10">
              <span className="text-sm font-medium text-[#89928B]">₹</span>

              <input
                type="number"
                min="1"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="5,000"
                required
                className="w-full border-0 bg-transparent px-3 py-3 text-sm text-[#303A36] outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-[#F9EFEC] px-3 py-2.5 text-sm text-[#B7654F]">
              {error}
            </p>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="flex-1 rounded-xl border border-[#E5E7E0] px-4 py-3 text-sm font-medium text-[#59645D] transition hover:bg-[#F5F3ED] disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="flex-1 rounded-xl bg-[#172B27] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#30473F] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : existingBudget
                  ? "Save changes"
                  : "Create budget"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
