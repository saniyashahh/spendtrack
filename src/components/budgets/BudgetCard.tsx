
import type { Budget } from "../../types/budget";

interface BudgetCardProps {
  budget: Budget;
  spent: number;
  onEdit: (budget: Budget) => void;
  onDelete: (budget: Budget) => void;
  deleting: boolean;
  canEdit: boolean;
}

const formatAmount = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function BudgetCard({
  budget,
  spent,
  onEdit,
  onDelete,
  deleting,
  canEdit,
}: BudgetCardProps) {
  const remaining = budget.amount - spent;
  const isOverBudget = remaining < 0;
  const percentage = (spent / budget.amount) * 100;
  const progress = Math.min(percentage, 100);

  return (
    <div className="rounded-2xl border border-[#E8E7DF] bg-white p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-[#303A36]">
          {budget.category}
        </h3>

        {canEdit && (
          <button
            type="button"
            onClick={() => onEdit(budget)}
            className="text-sm text-[#65716B] transition hover:text-[#172B27]"
          >
            Edit
          </button>
        )}
      </div>

      <div className="mt-5 flex items-end justify-between">
        <div>
          <p className="text-xs text-[#929A93]">Spent</p>
          <p className="mt-1 text-xl font-semibold text-[#303A36]">
            {formatAmount(spent)}
          </p>
        </div>

        <p className="text-sm text-[#929A93]">
          of {formatAmount(budget.amount)}
        </p>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#EEF0EB]">
        <div
          className={`h-full rounded-full ${
            isOverBudget ? "bg-[#C77D5B]" : "bg-[#82998A]"
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-[#929A93]">
          {isOverBudget ? "Overspent" : "Remaining"}
        </span>

        <span
          className={`text-sm font-medium ${
            isOverBudget ? "text-[#B7654F]" : "text-[#526F5B]"
          }`}
        >
          {formatAmount(Math.abs(remaining))}
        </span>
      </div>

      {canEdit && (
        <div className="mt-4 flex justify-end border-t border-[#F0F0EB] pt-3">
          <button
            type="button"
            onClick={() => onDelete(budget)}
            disabled={deleting}
            className="text-xs font-medium text-red-600 transition hover:text-red-800 disabled:opacity-50"
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      )}
    </div>
  );
}
