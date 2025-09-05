'use client';

import * as React from 'react';
import toast from 'react-hot-toast';
import { categoriesUC } from '../../api';
import type { CategoryMinimal, CreateCategoryDTO, CategoryType } from '@/src/utils/interface/Categories';

export function useCategories(type?: CategoryType) {
  const [data, setData] = React.useState<CategoryMinimal[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const fetchAll = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    const resp = await categoriesUC.list(type);
    setLoading(false);

    if (!resp.ok) {
      const msg = Array.isArray(resp.error?.message) ? resp.error?.message.join(', ') : resp.error?.message;
      setError(msg || 'No se pudieron cargar las categorías');
      return;
    }
    setData(resp.data ?? []);
  }, [type]);

  React.useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return { data, loading, error, refetch: fetchAll };
}

export function useCreateCategory(onCreated?: () => void) {
  const [loading, setLoading] = React.useState(false);

  async function submit(dto: CreateCategoryDTO) {
    setLoading(true);
    const resp = await categoriesUC.create(dto);
    setLoading(false);

    if (!resp.ok) {
      const msg = Array.isArray(resp.error?.message) ? resp.error?.message.join(', ') : resp.error?.message;
      toast.error(msg || 'No se pudo crear la categoría');
      return null;
    }

    toast.success('Categoría creada');
    onCreated?.();
    return resp.data;
  }

  return { submit, loading };
}