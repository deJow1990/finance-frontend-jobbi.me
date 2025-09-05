export type CategorySlice = {
  categoryName: string;
  total: number;
};

export type KpisByCategory = {
  income: CategorySlice[];
  expense: CategorySlice[];
};