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

const COLORS = [
  "#668B72",
  "#C77D5B",
  "#9AAB91",
  "#D6B88C",
  "#718B85",
  "#A58B78",
  "#8495A0",
  "#B5A4A0",
];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function SpendingPieChart({ transactions }: SpendingPieChartProps) {
  const totals = transactions.reduce<Record<string, number>>(
    (result, transaction) => {
      if (transaction.amount < 0) {
        result[transaction.category] =
          (result[transaction.category] || 0) +
          Math.abs(transaction.amount);
      }
      return result;
    },
    {}
  );

  const data = Object.entries(totals)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const totalSpent = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <section className="rounded-2xl border border-[#E5E3DA] bg-white p-6">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-[#25352E]">
          Spending breakdown
        </h2>
        <p className="mt-1 text-sm text-[#89928B]">
          Where your money goes
        </p>
      </div>

      {data.length === 0 ? (
        <div className="flex h-64 items-center justify-center text-sm text-[#89928B]">
          No expense data available
        </div>
      ) : (
        <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-[1fr_1fr]">
          <div className="relative h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={72}
                  outerRadius={100}
                  paddingAngle={3}
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) => [
                    formatCurrency(Number(value)),
                    "Spent",
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xs text-[#89928B]">Total spent</span>
              <span className="mt-1 text-xl font-semibold text-[#25352E]">
                {formatCurrency(totalSpent)}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {data.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="truncate text-sm text-[#59645D]">
                    {item.name}
                  </span>
                </div>

                <span className="shrink-0 text-sm font-medium text-[#303A36]">
                  {formatCurrency(item.value)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default SpendingPieChart;