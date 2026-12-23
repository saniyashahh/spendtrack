import { useMemo } from "react";
import type { Transaction } from "../types/transaction";

import CategorySpending from "../components/analytics/CategorySpending";
import MonthlyCashFlow from "../components/analytics/MonthlyCashFlow";

interface AnalyticsProps {
  transactions: Transaction[];
}

export default function Analytics({ transactions }: AnalyticsProps) {
  const { categories, months, maxMonthlyAmount } = useMemo(() => {
    const categoryTotals: Record<string, number> = {};

    const monthlyTotals: Record<
      string,
      { income: number; expenses: number }
    > = {};

    transactions.forEach((transaction) => {
      const amount = transaction.amount;
      const date = new Date(transaction.date);

      if (Number.isNaN(date.getTime())) return;

      if (amount < 0) {
        const expense = Math.abs(amount);

        categoryTotals[transaction.category] =
          (categoryTotals[transaction.category] || 0) + expense;
      }

      const monthKey = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;

      if (!monthlyTotals[monthKey]) {
        monthlyTotals[monthKey] = { income: 0, expenses: 0 };
      }

      if (amount > 0) {
        monthlyTotals[monthKey].income += amount;
      } else if (amount < 0) {
        monthlyTotals[monthKey].expenses += Math.abs(amount);
      }
    });

    const totalExpenses = Object.values(categoryTotals).reduce(
      (total, amount) => total + amount,
      0
    );

    const categories = Object.entries(categoryTotals)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage:
          totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0,
      }))
      .sort((a, b) => b.amount - a.amount);

    const months = Object.entries(monthlyTotals)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6)
      .map(([key, values]) => {
        const [year, month] = key.split("-").map(Number);

        const label = new Date(year, month - 1).toLocaleDateString(
          "en-IN",
          {
            month: "short",
            year: "2-digit",
          }
        );

        return {
          label,
          income: values.income,
          expenses: values.expenses,
          net: values.income - values.expenses,
        };
      });

    const maxMonthlyAmount = Math.max(
      1,
      ...months.flatMap((month) => [month.income, month.expenses])
    );

    return { categories, months, maxMonthlyAmount };
  }, [transactions]);

  return (
    <div className="space-y-6">
      <CategorySpending categories={categories} />

      <MonthlyCashFlow
        months={months}
        maxMonthlyAmount={maxMonthlyAmount}
      />
    </div>
  );
}