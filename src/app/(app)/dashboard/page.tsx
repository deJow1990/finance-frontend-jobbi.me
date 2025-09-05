'use client'

import * as React from 'react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { useKpis } from '../../../features/dashboard/hooks'
import { useTransactions } from '../../../features/dashboard/hooks'
import type { Transaction } from '../../../utils/interface/Transactions'

import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '../../../components/ui/card'
import { Input } from '../../../components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '../../../components/ui/table'

import { NewTransactionDialog } from './components/NewTransactionDialog';

const currency = new Intl.NumberFormat('es-HN', {
  style: 'currency',
  currency: 'HNL',
  maximumFractionDigits: 2,
})

export default function DashboardPage() {
  // KPIs
  const {
    data,
    loading: loadingKpis,
    error: errorKpis,
    refetch: refetchKpis,
  } = useKpis();

  // TRANSACCIONES (cliente)
  const {
    data: rows,
    loading: loadingTx,
    error: errorTx,
    refetch: refetchTx,
  } = useTransactions();

  const [query, setQuery] = React.useState('')
  const [pageSize, setPageSize] = React.useState(10)
  const [page, setPage] = React.useState(1)

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return rows
    return rows.filter((r: Transaction) =>
      r.category?.name?.toLowerCase().includes(q) ||
      r.note?.toLowerCase().includes(q)
    )
  }, [rows, query])

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const currentPage = Math.min(page, totalPages)
  const start = (currentPage - 1) * pageSize
  const end = start + pageSize
  const pageRows = filtered.slice(start, end)

  React.useEffect(() => {
    setPage(1)
  }, [query, pageSize])

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">

        {/* KPI'S */}
        <div className="grid auto-rows-fr gap-4 px-4 lg:px-6 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
          <Card className="h-full">
            <div className="flex h-full flex-col">
              <CardHeader>
                <CardDescription>Total ingresos</CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                  {loadingKpis ? '…' : currency.format(data?.totalIncome ?? 0)}
                </CardTitle>
              </CardHeader>
              <CardFooter className="mt-auto text-sm text-muted-foreground">
                Ingresos acumulados
              </CardFooter>
            </div>
          </Card>

          <Card className="h-full">
            <div className="flex h-full flex-col">
              <CardHeader>
                <CardDescription>Total gastos</CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                  {loadingKpis ? '…' : currency.format(data?.totalExpense ?? 0)}
                </CardTitle>
              </CardHeader>
              <CardFooter className="mt-auto text-sm text-muted-foreground">
                Gastos acumulados
              </CardFooter>
            </div>
          </Card>

          <Card className="h-full">
            <div className="flex h-full flex-col">
              <CardHeader>
                <CardDescription>Utilidad neta</CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                  {loadingKpis ? '…' : currency.format(data?.net ?? 0)}
                </CardTitle>
              </CardHeader>
              <CardFooter className="mt-auto text-sm text-muted-foreground">
                Ingresos − Gastos
              </CardFooter>
            </div>
          </Card>
        </div>

        {/* TRANSACTIONS */}
        <div className="flex flex-col gap-3 px-4 lg:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <Input
              placeholder="Buscar por categoría o nota…"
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
              <NewTransactionDialog 
                onCreated={() => {
                  refetchKpis();
                  refetchTx();
                }} 
              />
            </div>
          </div>

          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Categoría</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead className="text-right">Monto</TableHead>
                  <TableHead>Nota</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loadingTx ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                      Cargando…
                    </TableCell>
                  </TableRow>
                ) : errorTx ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-red-500">
                      {errorTx}{' '}
                      <button className="underline" onClick={refetchTx}>
                        Reintentar
                      </button>
                    </TableCell>
                  </TableRow>
                ) : pageRows.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                      Sin resultados
                    </TableCell>
                  </TableRow>
                ) : (
                  pageRows.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell className="whitespace-nowrap">
                        {format(new Date(t.occurredAt), 'dd MMM yyyy', { locale: es })}
                      </TableCell>
                      <TableCell className="font-medium">{t.category?.name ?? '-'}</TableCell>
                      <TableCell>
                        <Badge variant={t.type === 'INCOME' ? 'default' : 'secondary'}>
                          {t.type === 'INCOME' ? 'Ingreso' : 'Gasto'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {currency.format(t.amount)}
                      </TableCell>
                      <TableCell className="max-w-[28ch] truncate">{t.note ?? '—'}</TableCell>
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

        {errorKpis && (
          <p className="px-4 text-sm text-red-500">{errorKpis}</p>
        )}
      </div>
    </div>
  )
}