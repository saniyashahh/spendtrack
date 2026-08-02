import type { Transaction } from "../types/transaction";

interface SummaryCardsProps {
  transactions: Transaction[];
}

const formatCurrency = (value: number) =>
  `₹${value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

function SummaryCards({
  transactions,
}: SummaryCardsProps) {
  const { income, expenses } = transactions.reduce(
    (totals, transaction) => {
      if (transaction.amount > 0) {
        totals.income += transaction.amount;
      } else {
        totals.expenses += transaction.amount;
      }

      return totals;
    },
    { income: 0, expenses: 0 }
  );

  const cards = [
    {
      title: "Total Income",
      value: income,
      color: "text-green-600",
    },
    {
      title: "Total Expenses",
      value: Math.abs(expenses),
      color: "text-red-600",
    },
    {
      title: "Net Balance",
      value: income + expenses,
      color: "text-blue-600",
    },
  ];

  return (
    <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-xl bg-white p-5 shadow"
        >
          <p className="text-sm text-gray-500 md:text-base">
            {card.title}
          </p>

          <h2
            className={`mt-2 text-2xl font-bold md:text-3xl ${card.color}`}
          >
            {formatCurrency(card.value)}
          </h2>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;