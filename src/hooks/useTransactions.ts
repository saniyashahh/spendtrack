import { useEffect, useState } from "react";
import Papa from "papaparse";

import type { Transaction } from "../types/transaction";

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Papa.parse<Transaction>("/transactions.csv", {
      download: true,
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,

      complete: ({ data }) => {
        setTransactions(data.filter((t) => t.id));
        setLoading(false);
      },

      error: (error) => {
        console.error(error);
        setLoading(false);
      },
    });
  }, []);

  return { transactions, loading };
}