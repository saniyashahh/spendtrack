
import { useState } from "react";
import type { Transaction } from "../types/transaction";

interface Props {
  onClose: () => void;
  onSubmit: (
    transaction: Omit<Transaction, "id" | "createdAt" | "updatedAt">
  ) => Promise<void>;
}

const expenseCategories = [
  "Food",
  "Shopping",
  "Transport",
  "Bills",
  "Entertainment",
  "Health",
  "Other",
];

const incomeCategories = [
  "Salary",
  "Freelance",
  "Investment",
  "Other",
];

export default function AddTransactionModal({
  onClose,
  onSubmit,
}: Props) {
  const [type, setType] = useState<"expense" | "income">("expense");
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [merchant, setMerchant] = useState("");
  const [category, setCategory] = useState("Food");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const categories =
    type === "expense" ? expenseCategories : incomeCategories;

  const handleTypeChange = (newType: "expense" | "income") => {
    setType(newType);
    setCategory(newType === "expense" ? "Food" : "Salary");
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    const numericAmount = Number(amount);

    if (!merchant.trim() || !amount || numericAmount <= 0) {
      setError("Enter a merchant and a valid amount.");
      return;
    }

    try {
      setSaving(true);

      await onSubmit({
        date,
        merchant: merchant.trim(),
        category,
        amount:
          type === "expense"
            ? -numericAmount
            : numericAmount,
        description: description.trim() || undefined,
      });

      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl bg-[#F5F3ED] p-6 shadow-xl"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[#172B27]">
            Add transaction
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-2xl text-[#65716B] hover:text-[#172B27]"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="mb-5 grid grid-cols-2 rounded-lg bg-[#E8E8DF] p-1">
          <button
            type="button"
            onClick={() => handleTypeChange("expense")}
            className={`rounded-md py-2 text-sm font-medium ${
              type === "expense"
                ? "bg-[#172B27] text-white"
                : "text-[#65716B]"
            }`}
          >
            Expense
          </button>
          <button
            type="button"
            onClick={() => handleTypeChange("income")}
            className={`rounded-md py-2 text-sm font-medium ${
              type === "income"
                ? "bg-[#172B27] text-white"
                : "text-[#65716B]"
            }`}
          >
            Income
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-[#46534D]">
              Amount (₹)
            </label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              required
              className="w-full rounded-lg border border-[#D8D9D0] bg-white px-3 py-3 text-lg outline-none focus:border-[#657F70]"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-[#46534D]">
              Merchant / Source
            </label>
            <input
              value={merchant}
              onChange={(e) => setMerchant(e.target.value)}
              placeholder="e.g. Amazon, Monthly salary"
              required
              className="w-full rounded-lg border border-[#D8D9D0] bg-white px-3 py-2.5 outline-none focus:border-[#657F70]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm text-[#46534D]">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-[#D8D9D0] bg-white px-3 py-2.5 outline-none focus:border-[#657F70]"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm text-[#46534D]">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full rounded-lg border border-[#D8D9D0] bg-white px-3 py-2.5 outline-none focus:border-[#657F70]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm text-[#46534D]">
              Description (optional)
            </label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add a note..."
              className="w-full rounded-lg border border-[#D8D9D0] bg-white px-3 py-2.5 outline-none focus:border-[#657F70]"
            />
          </div>
        </div>

        {error && (
          <p className="mt-3 text-sm text-red-600">{error}</p>
        )}

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-lg border border-[#D8D9D0] py-2.5 text-sm text-[#46534D] hover:bg-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="flex-1 rounded-lg bg-[#172B27] py-2.5 text-sm font-medium text-white hover:bg-[#29443B] disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save transaction"}
          </button>
        </div>
      </form>
    </div>
  );
}
