import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import type { Transaction } from "../types/transaction";

interface SpendingPieChartProps {
  transactions: Transaction[];
}

const CATEGORY_COLORS: Record<string, string> = {
  "Rent/Housing": "#2563EB",
  Groceries: "#8B5CF6",
  "Dining Out": "#F97316",
  Transportation: "#22C55E",
  Entertainment: "#EAB308",
  Shopping: "#EC4899",
  Utilities: "#EF4444",
  "Health & Fitness": "#14B8A6",
  Travel: "#06B6D4",
  Subscriptions: "#6366F1",
};

const formatCurrency = (value: number) =>
  `₹${value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

function SpendingPieChart({
  transactions,
}: SpendingPieChartProps) {
  const categoryTotals = transactions.reduce<Record<string, number>>(
    (totals, transaction) => {
      if (transaction.amount >= 0) return totals;

      totals[transaction.category] =
        (totals[transaction.category] || 0) +
        Math.abs(transaction.amount);

      return totals;
    },
    {}
  );

  const data = Object.entries(categoryTotals).map(
    ([name, value]) => ({
      name,
      value: Number(value.toFixed(2)),
    })
  );

  const isIncomeOnly =
    transactions.length > 0 &&
    transactions.every(
      (transaction) => transaction.category === "Income"
    );

  return (
    <div
      className={`rounded-xl bg-white p-6 shadow ${
        isIncomeOnly
          ? "h-auto"
          : "h-[460px] lg:h-80"
      }`}
    >
      <h2 className="mb-4 text-xl font-semibold">
        Spending by Category
      </h2>

      {data.length === 0 ? (
        isIncomeOnly ? null : (
          <div className="flex h-[260px] items-center justify-center">
            <div className="text-center">
              <p className="text-lg font-medium text-gray-600">
                No expense to display
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Try selecting another category or date range.
              </p>
            </div>
          </div>
        )
      ) : (
        (() => {
          const highestCategory = data.reduce((max, current) =>
            current.value > max.value ? current : max
          );

          const isSingleCategory = data.length === 1;

          const color =
            CATEGORY_COLORS[highestCategory.name] ??
            "#DC2626";

          return (
            <div className="flex flex-col items-center gap-6 lg:h-[220px] lg:flex-row">
              <div className="h-56 w-full lg:h-full lg:w-1/2">
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <PieChart>
                    <Pie
                      data={data}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={45}
                      outerRadius={85}
                      paddingAngle={0}
                      label={false}
                    >
                      {data.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={
                            CATEGORY_COLORS[
                              entry.name
                            ] ?? "#9CA3AF"
                          }
                        />
                      ))}
                    </Pie>

                    <Tooltip
                      formatter={(value, name) => [
                        formatCurrency(Number(value)),
                        name,
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="w-full text-center lg:w-1/2 lg:pl-6 lg:text-left">
                {!isSingleCategory && (
                  <p className="text-sm uppercase tracking-wide text-gray-500">
                    Highest Spending
                  </p>
                )}

                <h3 className="mt-2 text-2xl font-bold text-gray-900">
                  {highestCategory.name}
                </h3>

                <p
                  className="mt-3 text-2xl font-bold md:text-3xl"
                  style={{ color }}
                >
                  {formatCurrency(highestCategory.value)}
                </p>
              </div>
            </div>
          );
        })()
      )}
    </div>
  );
}

export default SpendingPieChart;