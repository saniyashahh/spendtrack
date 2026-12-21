export interface Transaction {
  id: string;
  date: string;
  category: string;
  merchant: string;
  amount: number;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}