import { useMemo } from "react";
import type { Transaction } from "../types/transaction";

interface AnalyticsProps {
  transactions: Transaction[];
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function Analytics({ transactions }: AnalyticsProps) {
  const analytics = useMemo(() => {
    let income = 0;
    let expenses = 0;
    let expenseCount = 0;

    const categoryTotals: Record<string, number> = {};

    const monthlyTotals: Record<
      string,
      { income: number; expenses: number }
    > = {};

    transactions.forEach((transaction) => {
      const amount = transaction.amount;
      const date = new Date(transaction.date);

      if (amount > 0) {
        income += amount;
      } else if (amount < 0) {
        const expense = Math.abs(amount);

        expenses += expense;
        expenseCount += 1;

        categoryTotals[transaction.category] =
          (categoryTotals[transaction.category] || 0) + expense;
      }

      if (Number.isNaN(date.getTime())) return;

      const key = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;

      monthlyTotals[key] ??= {
        income: 0,
        expenses: 0,
      };

      if (amount > 0) {
        monthlyTotals[key].income += amount;
      } else if (amount < 0) {
        monthlyTotals[key].expenses += Math.abs(amount);
      }
    });

    const categories = Object.entries(categoryTotals)
      .map(([name, amount]) => ({
        name,
        amount,
        percentage: expenses > 0
          ? (amount / expenses) * 100
          : 0,
      }))
      .sort((a, b) => b.amount - a.amount);

    const monthlyData = Object.entries(monthlyTotals)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6)
      .map(([key, values]) => {
        const [year, month] = key.split("-");

        const label = new Date(
          Number(year),
          Number(month) - 1
        ).toLocaleDateString("en-IN", {
          month: "short",
          year: "2-digit",
        });

        return { label, ...values };
      });

    return {
      income,
      expenses,
      averageExpense: expenseCount ? expenses / expenseCount : 0,
      savingsRate: income > 0
        ? ((income - expenses) / income) * 100
        : null,
      categories,
      monthlyData,
      transactionCount: transactions.length,
      expenseCount,
    };
  }, [transactions]);

  const maxMonthlyAmount = Math.max(
    ...analytics.monthlyData.flatMap((month) => [
      month.income,
      month.expenses,
    ]),
    1
  );

  return (
    <div className="space-y-6">
      {/* Key metrics */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[
          {
            label: "Total income",
            value: formatCurrency(analytics.income),
            color: "text-[#668B72]",
          },
          {
            label: "Total expenses",
            value: formatCurrency(analytics.expenses),
            color: "text-[#C77D5B]",
          },
          {
            label: "Average expense",
            value: formatCurrency(analytics.averageExpense),
            color: "text-[#303A36]",
          },
          {
            label: "Savings rate",
            value: analytics.savingsRate === null
              ? "—"
              : `${analytics.savingsRate.toFixed(1)}%`,
            color: "text-[#303A36]",
          },
        ].map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-[#E5E3DA] bg-white p-5"
          >
            <p className="text-sm text-[#89928B]">
              {metric.label}
            </p>
            <p className={`mt-3 text-xl font-semibold ${metric.color}`}>
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {/* Category breakdown */}
      <div className="rounded-2xl border border-[#E5E3DA] bg-white p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-semibold text-[#25352E]">
            Spending by category
          </h2>

          <span className="text-sm font-medium text-[#303A36]">
            {formatCurrency(analytics.expenses)}
          </span>
        </div>

        {analytics.categories.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#89928B]">
            No expense data available yet.
          </p>
        ) : (
          <div className="space-y-5">
            {analytics.categories.map((category) => (
              <div key={category.name}>
                <div className="mb-2 flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-[#303A36]">
                    {category.name}
                  </span>

                  <div className="text-right">
                    <span className="text-sm font-medium text-[#303A36]">
                      {formatCurrency(category.amount)}
                    </span>
                    <span className="ml-2 text-xs text-[#89928B]">
                      {category.percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-[#F0EFE9]">
                  <div
                    className="h-full rounded-full bg-[#668B72]"
                    style={{ width: `${category.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Monthly cash flow */}
      <div className="rounded-2xl border border-[#E5E3DA] bg-white p-6">
        <div className="mb-6">
          <h2 className="font-semibold text-[#25352E]">
            Monthly cash flow
          </h2>
          <p className="mt-1 text-xs text-[#89928B]">
            Income compared with expenses · Last 6 active months
          </p>
        </div>

        {analytics.monthlyData.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#89928B]">
            No monthly data available yet.
          </p>
        ) : (
          <>
            <div className="mb-6 flex gap-5 text-xs text-[#65716B]">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#668B72]" />
                Income
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#C77D5B]" />
                Expenses
              </span>
            </div>

            <div className="space-y-6">
              {analytics.monthlyData.map((month) => (
                <div
                  key={month.label}
                  className="grid grid-cols-[65px_1fr] items-center gap-4"
                >
                  <span className="text-sm text-[#65716B]">
                    {month.label}
                  </span>

                  <div className="space-y-2">
                    <div className="h-3 overflow-hidden rounded-full bg-[#F0EFE9]">
                      <div
                        className="h-full rounded-full bg-[#668B72]"
                        style={{
                          width: `${(month.income / maxMonthlyAmount) * 100}%`,
                        }}
                      />
                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-[#F0EFE9]">
                      <div
                        className="h-full rounded-full bg-[#C77D5B]"
                        style={{
                          width: `${(month.expenses / maxMonthlyAmount) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Transaction activity */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E5E3DA] bg-white px-6 py-5">
        <div>
          <p className="text-sm font-medium text-[#303A36]">
            Transaction activity
          </p>
          <p className="mt-1 text-xs text-[#89928B]">
            {analytics.expenseCount} expenses recorded
          </p>
        </div>

        <p className="text-xl font-semibold text-[#303A36]">
          {analytics.transactionCount}
          <span className="ml-2 text-sm font-normal text-[#89928B]">
            total transactions
          </span>
        </p>
      </div>
    </div>
  );
}

export default Analytics;