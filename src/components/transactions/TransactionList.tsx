import type { Transaction } from "../../types/transaction";
import { formatCurrency, formatDate } from "../../utils/transactionUtils";

type SortField = "date" | "amount";

interface TransactionListProps {
  transactions: Transaction[];
  showControls: boolean;
  onDelete?: (id: string) => void;
  deletingId: string | null;
  onSort: (field: SortField) => void;
  sortIndicator: (field: SortField) => string;
}

export default function TransactionList({
  transactions,
  showControls,
  onDelete,
  deletingId,
  onSort,
  sortIndicator,
}: TransactionListProps) {
  return (
    <>
      {transactions.length === 0 ? (
        <div className="flex h-44 items-center justify-center text-sm text-[#89928B]">
          {showControls
            ? "No transactions match your filters."
            : "No recent transactions yet."}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-sm">
            <thead>
              <tr className="border-b border-[#ECEDE7] text-left text-xs text-[#89928B]">
                <th className="pb-4 font-medium">
                  <button onClick={() => onSort("date")}>
                    Date{sortIndicator("date")}
                  </button>
                </th>

                <th className="pb-4 font-medium">Transaction</th>
                <th className="pb-4 font-medium">Category</th>

                <th className="pb-4 text-right font-medium">
                  <button onClick={() => onSort("amount")}>
                    Amount{sortIndicator("amount")}
                  </button>
                </th>

                {onDelete && (
                  <th className="pb-4 text-right font-medium">
                    Action
                  </th>
                )}
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="border-b border-[#F0F0EB] last:border-0 hover:bg-[#FAFAF7]"
                >
                  <td className="whitespace-nowrap py-4 text-[#89928B]">
                    {formatDate(transaction.date)}
                  </td>

                  <td className="py-4">
                    <p className="font-medium text-[#303A36]">
                      {transaction.merchant}
                    </p>

                    {transaction.description && (
                      <p className="mt-1 text-xs text-[#A0A79F]">
                        {transaction.description}
                      </p>
                    )}
                  </td>

                  <td className="py-4">
                    <span className="rounded-lg bg-[#F1F2ED] px-3 py-1.5 text-xs text-[#59645D]">
                      {transaction.category}
                    </span>
                  </td>

                  <td
                    className={`whitespace-nowrap py-4 text-right font-semibold ${
                      transaction.amount < 0
                        ? "text-[#C77D5B]"
                        : "text-[#668B72]"
                    }`}
                  >
                    {formatCurrency(transaction.amount)}
                  </td>

                  {onDelete && (
                    <td className="py-4 text-right">
                      <button
                        onClick={() => onDelete(transaction.id)}
                        disabled={deletingId === transaction.id}
                        className="text-xs font-medium text-[#C77D5B] transition hover:text-red-700 disabled:opacity-50"
                      >
                        {deletingId === transaction.id
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}