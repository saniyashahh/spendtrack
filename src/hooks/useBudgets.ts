
import { useEffect, useState } from "react";
import type { Budget, NewBudget } from "../types/budget";

const API_URL = "http://localhost:5000/api/budgets";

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

export function useBudgets() {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const loadBudgets = async () => {
      try {
        const data = await apiRequest<Budget[]>(
          API_URL,
          { signal: controller.signal }
        );

        setBudgets(data);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
          console.error("Error fetching budgets:", err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadBudgets();

    return () => controller.abort();
  }, []);

  const addBudget = async (budget: NewBudget) => {
    const newBudget = await apiRequest<Budget>(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(budget),
    });

    setBudgets((current) => [newBudget, ...current]);

    return newBudget;
  };

  const updateBudget = async (id: string, budget: NewBudget) => {
    const updatedBudget = await apiRequest<Budget>(
      `${API_URL}/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(budget),
      }
    );

    setBudgets((current) =>
      current.map((item) =>
        item.id === id ? updatedBudget : item
      )
    );

    return updatedBudget;
  };

  const deleteBudget = async (id: string) => {
    await apiRequest<null>(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    setBudgets((current) =>
      current.filter((budget) => budget.id !== id)
    );
  };

  return {
    budgets,
    loading,
    error,
    addBudget,
    updateBudget,
    deleteBudget,
  };
}
