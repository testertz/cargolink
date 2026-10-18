import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StatusBadge } from '@/components/shared/status-badge';
import { Button } from '@/components/ui/button';
import { shipments } from '@/data/mock';

export const metadata = {
  title: 'Quotes',
};

const quotes = shipments.slice(0, 8).map((s, i) => ({
  ref: `CRG-Q${200000 + i * 137}`,
  route: `${s.origin} → ${s.destination}`,
  mode: s.mode === 'air' ? 'Air' : `Sea ${s.detail ?? ''}`,
  status: (['Accepted', 'Pending', 'Expired', 'Accepted', 'Pending', 'Declined', 'Accepted', 'Pending'] as const)[i],
  price: s.declaredValue,
  date: s.etd,
}));

export default function DashboardQuotesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Quotes</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Quote requests you&apos;ve made and their current status.
        </p>
      </div>

      <div className="rounded-xl border bg-card shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Quote ref</TableHead>
              <TableHead>Route</TableHead>
              <TableHead>Mode</TableHead>
              <TableHead>Indicative price</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {quotes.map((q) => (
              <TableRow key={q.ref}>
                <TableCell className="font-mono text-sm font-medium">{q.ref}</TableCell>
                <TableCell className="max-w-[240px] truncate text-sm text-muted-foreground">{q.route}</TableCell>
                <TableCell className="text-sm">{q.mode}</TableCell>
                <TableCell className="text-sm font-medium">{q.price}</TableCell>
                <TableCell className="text-sm">{q.date}</TableCell>
                <TableCell>
                  <StatusBadge status={q.status === 'Accepted' ? 'Delivered' : q.status === 'Pending' ? 'Pending' : 'Booked'} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <p className="text-sm text-muted-foreground">
        Need a new quote? <Button asChild variant="link" className="h-auto p-0 text-brand-orange"><a href="/quote">Request one here</a></Button>
      </p>
    </div>
  );
}
