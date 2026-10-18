'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip as ReTooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';

const data = [
  { month: 'May', shipments: 38 },
  { month: 'Jun', shipments: 44 },
  { month: 'Jul', shipments: 41 },
  { month: 'Aug', shipments: 52 },
  { month: 'Sep', shipments: 47 },
  { month: 'Oct', shipments: 39 },
];

const config = {
  shipments: { label: 'Shipments', color: 'hsl(var(--chart-1))' },
} satisfies ChartConfig;

export function ShipmentsChart() {
  return (
    <ChartContainer config={config} className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis tickLine={false} axisLine={false} fontSize={12} allowDecimals={false} />
          <ChartTooltip content={<ChartTooltipContent hideLabel />} cursor={false} />
          <Bar dataKey="shipments" fill="var(--color-shipments)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
