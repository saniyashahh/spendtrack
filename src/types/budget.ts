export interface Budget {
  id: string;
  category: string;
  month: number;
  year: number;
  amount: number;
  createdAt: string;
  updatedAt: string;
}

export type NewBudget = Pick<
  Budget,
  "category" | "month" | "year" | "amount"
>;