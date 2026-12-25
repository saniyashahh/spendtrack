
import { formatCurrency } from "../../utils/transactionUtils";

export interface CategorySpendingItem {
  category: string;
  amount: number;
  percentage: number;
}

interface CategorySpendingProps {
  categories: CategorySpendingItem[];
}

export default function CategorySpending({
  categories,
}: CategorySpendingProps) {
  return (
    <section className="rounded-2xl border border-[#E8E7DF] bg-white p-5 sm:p-6">
      <h2 className="text-base font-semibold text-[#25352E]">
        Spending by category
      </h2>

      {categories.length === 0 ? (
        <div className="flex h-36 items-center justify-center text-sm text-[#929A93]">
          No expense data available.
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {categories.map((item) => (
            <div key={item.category}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-[#303A36]">
                  {item.category}
                </span>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-[#929A93]">
                    {item.percentage.toFixed(0)}%
                  </span>
                  <span className="text-sm font-medium text-[#303A36]">
                    {formatCurrency(item.amount)}
                  </span>
                </div>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#F1F2ED]">
                <div
                  className="h-full rounded-full bg-[#82998A]"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
