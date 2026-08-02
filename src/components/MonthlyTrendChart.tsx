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

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const formatCurrency = (value: number) =>
  `₹${value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

function MonthlyTrendChart({
  transactions,
}: MonthlyTrendChartProps) {
  const monthlyTotals = transactions.reduce<Record<string, number>>(
    (totals, transaction) => {
      if (transaction.amount >= 0) return totals;

      const [, month, year] = transaction.date.split("-");
      const key = `${MONTHS[Number(month) - 1]} '${year.slice(2)}`;

      totals[key] =
        (totals[key] || 0) + Math.abs(transaction.amount);

      return totals;
    },
    {}
  );

  const data = Object.entries(monthlyTotals).map(
    ([month, amount]) => ({
      month,
      amount: Number(amount.toFixed(2)),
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
          : "h-[360px] md:h-80"
      }`}
    >
      <h2 className="mb-4 text-xl font-semibold">
        Monthly Spending Trend
      </h2>

      {data.length === 0 ? (
        isIncomeOnly ? null : (
          <div className="flex h-[260px] items-center justify-center">
            <div className="text-center">
              <p className="text-lg font-medium text-gray-600">
                No expense trend to display
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Try selecting another category or date range.
              </p>
            </div>
          </div>
        )
      ) : (
        <ResponsiveContainer width="100%" height="85%">
          <LineChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: -10,
              bottom: 0,
            }}
          >
            <CartesianGrid
              stroke="#E5E7EB"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11 }}
              interval="preserveStartEnd"
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11 }}
              width={45}
              tickFormatter={(value) => `₹${value / 1000}k`}
            />

            <Tooltip
              formatter={(value) => [
                formatCurrency(Number(value)),
                "Spent",
              ]}
            />

            <Line
              type="monotone"
              dataKey="amount"
              stroke="#2563EB"
              strokeWidth={2.5}
              dot={{ r: 2 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default MonthlyTrendChart;