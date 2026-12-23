import { useState } from "react";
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const numericAmount = Number(amount);

    if (!category.trim()) {
      setError("Please enter a category.");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Enter a valid budget amount.");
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold text-[#172B27]">
              {existingBudget ? "Edit budget" : "Create a budget"}
            </h2>
            <p className="mt-1 text-sm text-[#89928B]">
              Set a spending limit for {monthNames[month - 1]} {year}.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-xl text-[#89928B] hover:text-[#172B27]"
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#303A36]">
              Category
            </label>

            <input
              list="budget-categories"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g. Groceries"
              required
              className="w-full rounded-lg border border-[#E5E3DA] px-4 py-3 text-sm outline-none focus:border-[#82998A]"
            />

            <datalist id="budget-categories">
              {categories.map((item) => (
                <option key={item} value={item} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#303A36]">
              Monthly spending limit
            </label>

            <div className="flex items-center rounded-lg border border-[#E5E3DA] px-4 focus-within:border-[#82998A]">
              <span className="text-sm text-[#89928B]">₹</span>
              <input
                type="number"
                min="1"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="5000"
                required
                className="w-full border-0 bg-transparent px-3 py-3 text-sm text-[#303A36] outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#E5E3DA] px-4 py-2.5 text-sm text-[#59645D] hover:bg-[#F5F3ED]"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-[#172B27] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#30473F] disabled:opacity-50"
            >
              {saving ? "Saving..." : existingBudget ? "Save changes" : "Create budget"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}