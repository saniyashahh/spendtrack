import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import type { Transaction } from "../types/transaction";

interface MonthlyTrendChartProps {
  transactions: Transaction[];
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function MonthlyTrendChart({ transactions }: MonthlyTrendChartProps) {
  const monthlyTotals = transactions.reduce<Record<string, number>>(
    (totals, transaction) => {
      if (transaction.amount >= 0) return totals;

      const date = new Date(transaction.date);
      const key = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;

      totals[key] =
        (totals[key] || 0) + Math.abs(transaction.amount);

      return totals;
    },
    {}
  );

  const data = Object.entries(monthlyTotals)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, amount]) => {
      const [year, month] = key.split("-");

      return {
        month: new Date(
          Number(year),
          Number(month) - 1
        ).toLocaleDateString("en-IN", {
          month: "short",
          year: "2-digit",
        }),
        amount,
      };
    });

  return (
    <section className="rounded-2xl border border-[#E5E3DA] bg-white p-6">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-[#25352E]">
          Monthly spending
        </h2>
        <p className="mt-1 text-sm text-[#89928B]">
          Your expenses over time
        </p>
      </div>

      {data.length === 0 ? (
        <div className="flex h-64 items-center justify-center text-sm text-[#89928B]">
          No spending trend available
        </div>
      ) : (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <CartesianGrid
                stroke="#ECEDE7"
                strokeDasharray="3 5"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: "#89928B" }}
              />

              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: "#89928B" }}
                tickFormatter={(value) =>
                  value >= 1000 ? `₹${value / 1000}k` : `₹${value}`
                }
                width={55}
              />

              <Tooltip
                formatter={(value) => [
                  formatCurrency(Number(value)),
                  "Expenses",
                ]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #E5E3DA",
                }}
              />

              <Line
                type="monotone"
                dataKey="amount"
                stroke="#668B72"
                strokeWidth={3}
                dot={{ r: 3, fill: "#668B72", strokeWidth: 0 }}
                activeDot={{ r: 6, fill: "#C77D5B" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}

export default MonthlyTrendChart;