import type { Budget } from "../../types/budget";
import { formatCurrency } from "../../utils/transactionUtils";

interface BudgetCardProps {
  budget: Budget;
  spent: number;
  onEdit: (budget: Budget) => void;
}

export default function BudgetCard({
  budget,
  spent,
  onEdit,
}: BudgetCardProps) {
  const remaining = budget.amount - spent;
  const percentage = (spent / budget.amount) * 100;

  const isExceeded = percentage >= 100;
  const isNearLimit = percentage >= 80 && !isExceeded;

  const progressColor = isExceeded
    ? "bg-[#C77D5B]"
    : isNearLimit
      ? "bg-amber-500"
      : "bg-[#82998A]";

  return (
    <article className="rounded-2xl border border-[#E5E3DA] bg-white p-5">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-[#25352E]">
            {budget.category}
          </h3>
          <p className="mt-1 text-xs text-[#89928B]">
            Monthly budget
          </p>
        </div>

        <button
          onClick={() => onEdit(budget)}
          className="text-xs font-medium text-[#668B72] transition hover:text-[#172B27]"
        >
          Edit
        </button>
      </div>

      <div className="mb-2 flex items-end justify-between gap-2">
        <div>
          <p className="text-xs text-[#89928B]">Spent</p>
          <p className="mt-1 text-lg font-semibold text-[#303A36]">
            {formatCurrency(spent)}
          </p>
        </div>

        <p className="text-xs text-[#89928B]">
          of {formatCurrency(budget.amount)}
        </p>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-[#F1F2ED]">
        <div
          className={`h-full rounded-full transition-all ${progressColor}`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <span
          className={`text-xs font-medium ${
            isExceeded
              ? "text-[#C77D5B]"
              : isNearLimit
                ? "text-amber-600"
                : "text-[#668B72]"
          }`}
        >
          {isExceeded
            ? "Budget exceeded"
            : isNearLimit
              ? "Approaching limit"
              : "On track"}
        </span>

        <span className="text-xs text-[#89928B]">
          {Math.round(percentage)}%
        </span>
      </div>

      <div className="mt-4 border-t border-[#F0F0EB] pt-3">
        <p className="text-xs text-[#89928B]">
          {remaining >= 0 ? "Remaining" : "Over budget"}
        </p>

        <p
          className={`mt-1 text-sm font-semibold ${
            remaining < 0 ? "text-[#C77D5B]" : "text-[#303A36]"
          }`}
        >
          {formatCurrency(Math.abs(remaining))}
        </p>
      </div>
    </article>
  );
}