import { formatCurrency } from "../../utils/transactionUtils";

export interface MonthlyCashFlowItem {
  label: string;
  income: number;
  expenses: number;
  net: number;
}

interface MonthlyCashFlowProps {
  months: MonthlyCashFlowItem[];
  maxMonthlyAmount: number;
}

export default function MonthlyCashFlow({
  months,
  maxMonthlyAmount,
}: MonthlyCashFlowProps) {
  return (
    <section className="rounded-2xl border border-[#E5E3DA] bg-white p-5 sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-[#25352E]">
            Monthly cash flow
          </h2>
          <p className="mt-1 text-sm text-[#89928B]">
            Compare your income and expenses over time.
          </p>
        </div>

        <div className="flex gap-4 text-xs text-[#89928B]">
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#82998A]" />
            Income
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#C77D5B]" />
            Expenses
          </span>
        </div>
      </div>

      {months.length === 0 ? (
        <div className="flex h-40 items-center justify-center text-sm text-[#89928B]">
          No monthly data available yet.
        </div>
      ) : (
        <div className="space-y-6">
          {months.map((month) => (
            <div key={month.label}>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-[#303A36]">
                  {month.label}
                </span>

                <span
                  className={`text-xs font-medium ${
                    month.net < 0 ? "text-[#C77D5B]" : "text-[#668B72]"
                  }`}
                >
                  Net {formatCurrency(month.net)}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-16 text-xs text-[#89928B]">
                    Income
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#F1F2ED]">
                    <div
                      className="h-full rounded-full bg-[#82998A]"
                      style={{
                        width: `${
                          (month.income / maxMonthlyAmount) * 100
                        }%`,
                      }}
                    />
                  </div>
                  <span className="w-24 text-right text-xs text-[#59645D]">
                    {formatCurrency(month.income)}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-16 text-xs text-[#89928B]">
                    Expenses
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#F1F2ED]">
                    <div
                      className="h-full rounded-full bg-[#C77D5B]"
                      style={{
                        width: `${
                          (month.expenses / maxMonthlyAmount) * 100
                        }%`,
                      }}
                    />
                  </div>
                  <span className="w-24 text-right text-xs text-[#59645D]">
                    {formatCurrency(month.expenses)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}