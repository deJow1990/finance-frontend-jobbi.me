'use client'

import * as React from 'react'
import { Pie, PieChart } from 'recharts'
import { TrendingUp } from 'lucide-react'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '../../../components/ui/chart'
import { useKpis } from '@/src/features/dashboard/hooks'
import { useKpisByCategory } from '@/src/features/transactions/hooks'

import { PieByCategory } from './components/PieByCategory'

const currency = new Intl.NumberFormat('es-HN', {
  style: 'currency',
  currency: 'HNL',
  maximumFractionDigits: 2,
})

export default function BalancePage() {
  const { data, loading, error, refetch } = useKpis()
  const { data: byCat, loading: loadingCats, error: errorCats, refetch: refetchCats } = useKpisByCategory()

  const chartData = React.useMemo(() => {
    const inc = data?.totalIncome ?? 0
    const exp = data?.totalExpense ?? 0
    return [
      { key: 'income', label: 'Ingresos', value: inc, fill: '#a78bfa' },
      { key: 'expense', label: 'Gastos', value: exp, fill: '#8b5cf6' },
    ]
  }, [data])

  const chartConfig: ChartConfig = {
    income: { label: 'Ingresos', color: '#a78bfa' },
    expense: { label: 'Gastos', color: '#8b5cf6' },
  }

  const total = (data?.totalIncome ?? 0) + (data?.totalExpense ?? 0)

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
        <div className="flex flex-col gap-3 px-4 lg:px-6">
          <Card className="flex flex-col">
            <CardHeader className="items-center pb-0">
              <CardTitle>Balance</CardTitle>
              <CardDescription>Distribución de ingresos vs gastos</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 pb-0">
              {loading ? (
                <div className="mx-auto my-10 h-[250px] w-[250px] animate-pulse rounded-full bg-muted" />
              ) : error ? (
              <div className="flex flex-col items-center gap-2 py-10 text-sm text-red-500">
                {error}
                <button className="underline" onClick={refetch}>Reintentar</button>
              </div>
              ) : (
                <ChartContainer
                  config={chartConfig}
                  className="mx-auto aspect-square max-h-[280px]"
                  style={
                    {
                      '--color-income': 'var(--chart-1)',
                      '--color-expense': 'var(--chart-2)',
                    } as React.CSSProperties
                  }
                >
                  <PieChart>
                    <ChartTooltip
                      cursor={false}
                      content={
                        <ChartTooltipContent
                          hideLabel
                        />
                      }
                    />
                    <Pie
                      data={chartData}
                      dataKey="value"
                      nameKey="label"
                      innerRadius={60}
                      strokeWidth={2}
                    />
                  </PieChart>
                </ChartContainer>
              )}
            </CardContent>

            {!loading && !error && (
              <CardFooter className="flex-col gap-2 text-sm">
                <div className="flex items-center gap-2 leading-none font-medium">
                  Total: {currency.format(total)} <TrendingUp className="h-4 w-4" />
                </div>
                <div className="text-muted-foreground leading-none">
                  {`Ingresos: ${currency.format(data?.totalIncome ?? 0)} | Gastos: ${currency.format(data?.totalExpense ?? 0)}`}
                </div>
              </CardFooter>
            )}
          </Card>

          <div className="grid gap-4 my-4 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
            <PieByCategory
              title="Ingresos por categoría"
              subtitle="Distribución de ingresos"
              data={byCat?.income}
              loading={loadingCats}
              error={errorCats}
              onRetry={refetchCats}
            />

            <PieByCategory
              title="Gastos por categoría"
              subtitle="Distribución de gastos"
              data={byCat?.expense}
              loading={loadingCats}
              error={errorCats}
              onRetry={refetchCats}
            />
          </div>
        </div>
      </div>
    </div>
  )
}