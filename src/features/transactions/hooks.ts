'use client';

import * as React from 'react';
import { transactionsUC } from '../../api';
import type { CreateTransaction } from '@/src/utils/interface/Transactions';
import { KpisByCategory } from '@/src/utils/interface/KpisByCategory';

export function useCreateTransaction(onCreated?: () => void) {
  const [loading, setLoading] = React.useState(false);

  async function submit(dto: CreateTransaction) {
    setLoading(true);
    const resp = await transactionsUC.create(dto);
    setLoading(false);

    if (!resp.ok) {
      return null;
    }

    onCreated?.();
    return resp.data!;
  }

  return { submit, loading };
}

export function useKpisByCategory() {
  const [data, setData] = React.useState<KpisByCategory | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const fetchAll = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    const resp = await transactionsUC.kpisByCategory();
    setLoading(false);

    if (!resp.ok) {
      const msg = Array.isArray(resp.error?.message)
        ? resp.error?.message.join(", ")
        : resp.error?.message;
      setError(msg || "No se pudo cargar el KPI por categoría");
      return;
    }

    setData(resp.data ?? null);
  }, []);

  React.useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return { data, loading, error, refetch: fetchAll };
}