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
    <section className="rounded-2xl border border-[#E5E3DA] bg-white p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-[#25352E]">
          Spending by category
        </h2>
        <p className="mt-1 text-sm text-[#89928B]">
          See where your expenses are going.
        </p>
      </div>

      {categories.length === 0 ? (
        <div className="flex h-40 items-center justify-center text-sm text-[#89928B]">
          No expense data available yet.
        </div>
      ) : (
        <div className="space-y-5">
          {categories.map((item) => (
            <div key={item.category}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-[#303A36]">
                  {item.category}
                </span>

                <div className="text-right">
                  <span className="text-sm font-semibold text-[#303A36]">
                    {formatCurrency(item.amount)}
                  </span>
                  <span className="ml-2 text-xs text-[#89928B]">
                    {item.percentage.toFixed(1)}%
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