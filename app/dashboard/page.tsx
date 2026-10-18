import Link from 'next/link';
import { ArrowRight, CheckCircle2, Package, Receipt, Wallet } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StatusBadge } from '@/components/shared/status-badge';
import { ShipmentsChart } from '@/components/sections/shipments-chart';
import { invoices, shipments } from '@/data/mock';

const statCards = [
  { title: 'Active shipments', value: shipments.filter((s) => !['Delivered', 'Pending'].includes(s.status)).length, icon: Package, hint: 'in motion now' },
  { title: 'Delivered', value: shipments.filter((s) => s.status === 'Delivered').length, icon: CheckCircle2, hint: 'all time' },
  { title: 'Open invoices', value: invoices.filter((i) => i.status !== 'Paid').length, icon: Receipt, hint: 'awaiting payment' },
  { title: 'Unpaid balance', value: `$${invoices.filter((i) => i.status !== 'Paid').reduce((a, i) => a + i.amount, 0).toLocaleString()}`, icon: Wallet, hint: 'USD' },
];

export default function DashboardOverviewPage() {
  const recent = shipments.slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-bold">Overview</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Welcome back, Mwa Enterprises. Here&apos;s what&apos;s moving.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((c) => (
          <Card key={c.title}>
            <CardContent className="flex items-center gap-4 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange">
                <c.icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm text-muted-foreground">{c.title}</p>
                <p className="font-heading text-2xl font-bold">{c.value}</p>
                <p className="text-xs text-muted-foreground">{c.hint}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart + recent shipments */}
      <div className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Shipments per month</CardTitle>
          </CardHeader>
          <CardContent>
            <ShipmentsChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="text-base">Recent shipments</CardTitle>
            <Link href="/dashboard/shipments" className="flex items-center text-sm font-medium text-brand-orange hover:underline">
              View all
              <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden />
            </Link>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Reference</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recent.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell>
                      <Link href={`/dashboard/shipments/${s.id}`} className="font-mono text-sm font-medium text-brand-orange hover:underline">
                        {s.reference}
                      </Link>
                    </TableCell>
                    <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">
                      {s.origin} &rarr; {s.destination}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={s.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
