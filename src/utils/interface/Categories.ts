export type CategoryType = 'INCOME' | 'EXPENSE';

export type CategoryMinimal = {
  id: string;
  name: string;
};

export type CategoryFull = {
  id: string;
  name: string;
  type: CategoryType;
  userId: string;
  createdAt: string;
};

export type CreateCategoryDTO = {
  name: string;
  type: CategoryType;
};