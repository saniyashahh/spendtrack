import { useMemo, useState } from "react";
import type { Transaction } from "../types/transaction";

type SortField = "date" | "amount";
type SortOrder = "asc" | "desc";
export type TransactionType = "All" | "Income" | "Expense";

const ITEMS_PER_PAGE = 8;

export function useTransactionFilters(transactions: Transaction[]) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] =
    useState<TransactionType>("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [sortField, setSortField] = useState<SortField>("date");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [currentPage, setCurrentPage] = useState(1);

  const categories = useMemo(
    () => [...new Set(transactions.map((t) => t.category))].sort(),
    [transactions]
  );

  const filteredTransactions = useMemo(() => {
    const query = search.trim().toLowerCase();

    return transactions.filter((transaction) => {
      const matchesSearch =
        !query ||
        transaction.merchant.toLowerCase().includes(query) ||
        (transaction.description ?? "").toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === "All" ||
        transaction.category === selectedCategory;

      const matchesType =
        selectedType === "All" ||
        (selectedType === "Income" && transaction.amount > 0) ||
        (selectedType === "Expense" && transaction.amount < 0);

      const date = transaction.date.slice(0, 10);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesType &&
        (!startDate || date >= startDate) &&
        (!endDate || date <= endDate)
      );
    });
  }, [
    transactions,
    search,
    selectedCategory,
    selectedType,
    startDate,
    endDate,
  ]);

  const sortedTransactions = useMemo(() => {
    return [...filteredTransactions].sort((a, b) => {
      const comparison =
        sortField === "amount"
          ? a.amount - b.amount
          : new Date(a.date).getTime() - new Date(b.date).getTime();

      return sortOrder === "asc" ? comparison : -comparison;
    });
  }, [filteredTransactions, sortField, sortOrder]);

  const totalPages = Math.max(
    1,
    Math.ceil(sortedTransactions.length / ITEMS_PER_PAGE)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedTransactions = sortedTransactions.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSelectedType("All");
    setStartDate("");
    setEndDate("");
    setCurrentPage(1);
  };

  const handleSort = (field: SortField) => {
    setCurrentPage(1);

    if (sortField === field) {
      setSortOrder((previous) =>
        previous === "asc" ? "desc" : "asc"
      );
    } else {
      setSortField(field);
      setSortOrder("desc");
    }
  };

  const sortIndicator = (field: SortField) =>
    sortField === field
      ? sortOrder === "asc"
        ? " ↑"
        : " ↓"
      : "";

  return {
    search,
    setSearch,
    selectedCategory,
    setSelectedCategory,
    selectedType,
    setSelectedType,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    categories,
    filteredTransactions,
    sortedTransactions,
    paginatedTransactions,
    safePage,
    totalPages,
    currentPage,
    setCurrentPage,
    clearFilters,
    handleSort,
    sortIndicator,
  };
}