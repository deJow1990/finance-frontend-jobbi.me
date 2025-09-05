
"use client"

import * as React from "react";
import { Pie, PieChart } from "recharts";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../../../components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "../../../../components/ui/chart";

type Slice = { categoryName: string; total: number };

const pastelViolet = [
  "#a78bfa",
  "#8b5cf6",
  "#7c3aed",
  "#6d28d9",
  "#9333ea",
  "#a21caf",
  "#c026d3",
  "#d946ef",
];

const currency = new Intl.NumberFormat("es-HN", {
  style: "currency",
  currency: "HNL",
  maximumFractionDigits: 2,
});

export function PieByCategory({
  title,
  subtitle,
  data,
  loading,
  error,
  onRetry,
}: {
  title: string;
  subtitle?: string;
  data?: Slice[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}) {
  const chartData = (data ?? []).map((s, i) => ({
    name: s.categoryName,
    value: s.total,
    fill: pastelViolet[i % pastelViolet.length],
  }));

  const chartConfig: ChartConfig = {
    total: { label: "Total" },
  };

  const totalAll = (data ?? []).reduce((acc, s) => acc + s.total, 0);

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>{title}</CardTitle>
        {subtitle && <CardDescription>{subtitle}</CardDescription>}
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        {loading ? (
          <div className="mx-auto my-10 h-[260px] w-[260px] animate-pulse rounded-full bg-muted" />
        ) : error ? (
          <div className="flex flex-col items-center gap-2 py-10 text-sm text-red-500">
            {error}
            {onRetry && (
              <button onClick={onRetry} className="underline">
                Reintentar
              </button>
            )}
          </div>
        ) : (
          <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[300px]">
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
                nameKey="name"
                innerRadius={60}
                strokeWidth={2}
              />
            </PieChart>
          </ChartContainer>
        )}
      </CardContent>
      {!loading && !error && (
        <CardFooter className="flex-col gap-1 text-sm">
          <div className="leading-none font-medium">
            Total: {currency.format(totalAll)}
          </div>
          <div className="text-muted-foreground leading-none">
            {data && data.length > 0
              ? `${data.length} categorías`
              : "Sin datos"}
          </div>
        </CardFooter>
      )}
    </Card>
  );
}