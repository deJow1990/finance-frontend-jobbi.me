import { ApiAdapterBackend } from './adapter/axios-backend.adapter';
import { AuthUC } from './use-cases/auth.uc';
import { TransactionsUC } from "./use-cases/transactions.uc";
import { CategoriesUC } from './use-cases/categories.uc';

const httpBackend = new ApiAdapterBackend();

export const authUC = new AuthUC(httpBackend);
export const transactionsUC = new TransactionsUC(httpBackend);
export const categoriesUC = new CategoriesUC(httpBackend);