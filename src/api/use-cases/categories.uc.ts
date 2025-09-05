import type { HttpAdapter } from '../adapter/http.adapter';
import type { ApiResponse } from '../../utils/interface/ApiResponse';
import type { CategoryMinimal, CategoryFull, CreateCategoryDTO, CategoryType } from '@/src/utils/interface/Categories';

export class CategoriesUC {
  constructor(private readonly http: HttpAdapter) {}

  list(type?: CategoryType): Promise<ApiResponse<CategoryMinimal[]>> {
    const url = type ? `/categories?type=${type}` : '/categories';
    return this.http.get<CategoryMinimal[]>(url);
  }

  create(dto: CreateCategoryDTO): Promise<ApiResponse<CategoryFull>> {
    return this.http.post<CategoryFull>('/categories', dto);
  }
}