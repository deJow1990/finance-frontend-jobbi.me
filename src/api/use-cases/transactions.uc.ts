import type { HttpAdapter } from "../adapter/http.adapter";
import type { ApiResponse } from "../../utils/interface/ApiResponse";
import type { Kpis } from "../../utils/interface/Kpis";
import type { Transaction, CreateTransaction } from "@/src/utils/interface/Transactions";
import { KpisByCategory } from "@/src/utils/interface/KpisByCategory";

export class TransactionsUC {
  constructor(private readonly http: HttpAdapter) {}

  getKpis(): Promise<ApiResponse<Kpis>> {
    return this.http.get<Kpis>("/transactions/kpis");
  }

  list() {
    return this.http.get<Transaction[]>("/transactions");
  }

  create(dto: CreateTransaction): Promise<ApiResponse<Transaction>> {
    return this.http.post<Transaction>("/transactions", dto);
  }

  kpisByCategory(params?: { start?: string; end?: string }): Promise<ApiResponse<KpisByCategory>> {
    return this.http.get<KpisByCategory>("/transactions/kpis/by-category", {
      params,
    });
  }
}