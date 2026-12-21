import type { Transaction } from "../types/transaction";

interface SummaryCardsProps {
  transactions: Transaction[];
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function SummaryCards({ transactions }: SummaryCardsProps) {
  const { income, expenses } = transactions.reduce(
    (totals, transaction) => {
      if (transaction.amount > 0) {
        totals.income += transaction.amount;
      } else {
        totals.expenses += Math.abs(transaction.amount);
      }

      return totals;
    },
    { income: 0, expenses: 0 }
  );

  const balance = income - expenses;

  return (
    <section className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">

      {/* Main balance */}
      <div className="relative overflow-hidden rounded-2xl bg-[#172B27] p-7 text-[#F5F3ED] sm:p-9">
        <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full border border-white/10" />
        <div className="absolute -right-4 -top-8 h-40 w-40 rounded-full border border-white/10" />

        <p className="relative text-sm font-medium text-[#B5C9B8]">
          Net balance
        </p>

        <h2 className="relative mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
          {formatCurrency(balance)}
        </h2>

        <div className="relative mt-8 flex items-center gap-2 text-sm text-[#B5C9B8]">
          <span className="h-2 w-2 rounded-full bg-[#B5C9B8]" />
          Income minus expenses
        </div>
      </div>

      {/* Income and expenses */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <div className="flex flex-col justify-center rounded-2xl border border-[#E5E3DA] bg-white p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#7B857D]">Total income</p>
            <span className="text-lg text-[#668B72]">↗</span>
          </div>

          <p className="mt-4 text-2xl font-semibold tracking-tight text-[#30483B]">
            {formatCurrency(income)}
          </p>
        </div>

        <div className="flex flex-col justify-center rounded-2xl border border-[#E5E3DA] bg-white p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#7B857D]">Total expenses</p>
            <span className="text-lg text-[#C77D5B]">↘</span>
          </div>

          <p className="mt-4 text-2xl font-semibold tracking-tight text-[#303A36]">
            {formatCurrency(expenses)}
          </p>
        </div>
      </div>
    </section>
  );
}

export default SummaryCards;