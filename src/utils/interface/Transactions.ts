export type CategoryType = 'INCOME' | 'EXPENSE';

export type Category = {
  id: string;
  name: string;
  type: CategoryType;
  userId: string;
  createdAt: string;
};

export type Transaction = {
  id: string;
  userId: string;
  categoryId: string;
  category: Category;
  type: CategoryType;
  amount: number;
  occurredAt: string;
  note?: string;
  createdAt: string;
};

export type CreateTransaction = {
  categoryId: string;
  type: "INCOME" | "EXPENSE";
  amount: number;
  occurredAt: string;
  note?: string;
};