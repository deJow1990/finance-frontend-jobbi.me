"use client";

import * as React from "react";
import { transactionsUC } from "../../api";
import type { Kpis } from "@/src/utils/interface/Kpis";
import type { Transaction } from "@/src/utils/interface/Transactions";

export function useKpis() {
  const [data, setData] = React.useState<Kpis | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  async function fetchKpis() {
    setLoading(true);
    setError(null);
    const resp = await transactionsUC.getKpis();
    setLoading(false);

    if (!resp.ok) {
      const msg = Array.isArray(resp.error?.message)
        ? resp.error?.message.join(", ")
        : resp.error?.message;
      setError(msg || "No se pudieron obtener los KPIs");
      return;
    }
    setData(resp.data!);
  }

  React.useEffect(() => {
    fetchKpis();
  }, []);

  return { data, loading, error, refetch: fetchKpis };
}

export function useTransactions() {
  const [data, setData] = React.useState<Transaction[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const fetchAll = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    const resp = await transactionsUC.list();
    setLoading(false);

    if (!resp.ok) {
      const msg = Array.isArray(resp.error?.message)
        ? resp.error?.message.join(", ")
        : resp.error?.message;
      setError(msg || "No se pudieron cargar las transacciones");
      return;
    }

    setData(resp.data ?? []);
  }, []);

  React.useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return { data, loading, error, refetch: fetchAll };
}