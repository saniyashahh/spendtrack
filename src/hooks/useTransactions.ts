import { useEffect, useState } from "react";
import type { Transaction } from "../types/transaction";

type NewTransaction = Omit<
  Transaction,
  "id" | "createdAt" | "updatedAt"
>;

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const loadTransactions = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/transactions",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch transactions");
        }

        const result = await response.json();
        setTransactions(result.data);
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("Error fetching transactions:", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadTransactions();

    return () => controller.abort();
  }, []);

  const addTransaction = async (transaction: NewTransaction) => {
    const response = await fetch(
      "http://localhost:5000/api/transactions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(transaction),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to add transaction");
    }

    setTransactions((current) => [result.data, ...current]);
  };

  const deleteTransaction = async (id: string) => {
    const response = await fetch(
      `http://localhost:5000/api/transactions/${id}`,
      {
        method: "DELETE",
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to delete transaction");
    }

    setTransactions((current) =>
      current.filter((transaction) => transaction.id !== id)
    );
  };

  return {
    transactions,
    loading,
    addTransaction,
    deleteTransaction,
  };
}