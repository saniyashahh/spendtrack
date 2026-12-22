import { useEffect, useState } from "react";
import type { Transaction } from "../types/transaction";

const API_URL = "http://localhost:5000/api/transactions";

type NewTransaction = Omit<
  Transaction,
  "id" | "createdAt" | "updatedAt"
>;

interface ApiResponse<T> {
  status: string;
  data: T;
  message?: string;
}

async function apiRequest<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(url, options);

  let result: ApiResponse<T>;

  try {
    result = await response.json();
  } catch {
    throw new Error("Invalid response from server");
  }

  if (!response.ok) {
    throw new Error(result.message || "Something went wrong");
  }

  return result.data;
}

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const loadTransactions = async () => {
      try {
        const data = await apiRequest<Transaction[]>(
          API_URL,
          { signal: controller.signal }
        );

        setTransactions(data);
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
    const newTransaction = await apiRequest<Transaction>(
      API_URL,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(transaction),
      }
    );

    setTransactions((current) => [
      newTransaction,
      ...current,
    ]);
  };

  const deleteTransaction = async (id: string) => {
    await apiRequest<null>(
      `${API_URL}/${id}`,
      { method: "DELETE" }
    );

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