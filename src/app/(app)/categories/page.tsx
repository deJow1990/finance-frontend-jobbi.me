'use client'

import * as React from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select'
import { Input } from '../../../components/ui/input'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '../../../components/ui/table'

import { useCategories } from '../../../features/categories/hooks'
import { NewCategoryDialog } from './components/NewCategoryDialog';

type CategoryRow = { id: string; name: string; type: 'INCOME' | 'EXPENSE' }

export default function CategoriesPage() {
  const { data: cats = [], loading, refetch } = useCategories() as unknown as { data: CategoryRow[]; loading: boolean; refetch: () => void }

  const [query, setQuery] = React.useState('')
  const [pageSize, setPageSize] = React.useState(10)
  const [currentPage, setPage] = React.useState(1)

  const handleCreated = React.useCallback(() => {
    refetch();
    setPage(1);
  }, [refetch]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return cats
    return cats.filter((c) => c.name.toLowerCase().includes(q))
  }, [cats, query])

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const start = (currentPage - 1) * pageSize
  const pageRows = filtered.slice(start, start + pageSize)

  React.useEffect(() => {
    setPage(1)
  }, [query, pageSize])

  React.useEffect(() => {
    if (currentPage > totalPages) setPage(totalPages)
  }, [currentPage, totalPages])

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
        {/* LISTADO DE CATEGORÍAS */}
        <div className="flex flex-col gap-3 px-4 lg:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <Input
              placeholder="Buscar por nombre…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full sm:max-w-xs"
            />
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Filas:</span>
              <Select value={String(pageSize)} onValueChange={(v) => setPageSize(Number(v))}>
                <SelectTrigger className="w-[90px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[5, 10, 20, 50].map((n) => (
                    <SelectItem key={n} value={String(n)}>
                      {n}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <NewCategoryDialog onCreated={handleCreated} />
            </div>
          </div>

          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Tipo</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={2} className="h-24 text-center text-muted-foreground">
                      Cargando…
                    </TableCell>
                  </TableRow>
                ) : pageRows.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={2} className="h-24 text-center text-muted-foreground">
                      Sin resultados
                    </TableCell>
                  </TableRow>
                ) : (
                  pageRows.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell className="font-medium">{c.name}</TableCell>
                      <TableCell>
                        <Badge variant={c.type === 'INCOME' ? 'default' : 'secondary'}>
                          {c.type === 'INCOME' ? 'Ingreso' : 'Gasto'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
            <div className="text-sm text-muted-foreground">
              Mostrando <span className="font-medium">{pageRows.length}</span> de{' '}
              <span className="font-medium">{total}</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage <= 1}
              >
                Anterior
              </Button>
              <span className="text-sm">
                Página <span className="font-medium">{currentPage}</span> / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage >= totalPages}
              >
                Siguiente
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}