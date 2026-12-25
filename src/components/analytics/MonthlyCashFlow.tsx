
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
    <section className="rounded-2xl border border-[#E8E7DF] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-[#25352E]">
          Monthly cash flow
        </h2>

        <div className="flex items-center gap-4 text-xs text-[#929A93]">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#82998A]" />
            Income
          </span>

          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#C77D5B]" />
            Expenses
          </span>
        </div>
      </div>

      {months.length === 0 ? (
        <div className="flex h-36 items-center justify-center text-sm text-[#929A93]">
          No monthly data available.
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {months.map((month) => (
            <div key={month.label}>
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-[#303A36]">
                  {month.label}
                </span>

                <span
                  className={`text-xs font-medium ${
                    month.net < 0 ? "text-[#B7654F]" : "text-[#668B72]"
                  }`}
                >
                  Net {formatCurrency(month.net)}
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#F1F2ED]">
                    <div
                      className="h-full rounded-full bg-[#82998A]"
                      style={{
                        width: `${(month.income / maxMonthlyAmount) * 100}%`,
                      }}
                    />
                  </div>

                  <span className="w-28 text-right text-xs tabular-nums text-[#59645D]">
                    {formatCurrency(month.income)}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#F1F2ED]">
                    <div
                      className="h-full rounded-full bg-[#C77D5B]"
                      style={{
                        width: `${(month.expenses / maxMonthlyAmount) * 100}%`,
                      }}
                    />
                  </div>

                  <span className="w-28 text-right text-xs tabular-nums text-[#59645D]">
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
