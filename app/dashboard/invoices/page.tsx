'use client';

import { toast } from 'sonner';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StatusBadge } from '@/components/shared/status-badge';
import { invoices } from '@/data/mock';

export default function DashboardInvoicesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Invoices</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Freight, clearance and service invoices with their payment status.
        </p>
      </div>

      <div className="rounded-xl border bg-card shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Shipment</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Issued</TableHead>
              <TableHead>Due</TableHead>
              <TableHead>Status</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((inv) => (
              <TableRow key={inv.id}>
                <TableCell className="font-mono text-sm font-medium">{inv.number}</TableCell>
                <TableCell className="font-mono text-sm text-muted-foreground">{inv.shipmentRef}</TableCell>
                <TableCell className="text-sm font-medium">
                  ${inv.amount.toLocaleString()} {inv.currency}
                </TableCell>
                <TableCell className="text-sm">{inv.issued}</TableCell>
                <TableCell className="text-sm">{inv.due}</TableCell>
                <TableCell>
                  <StatusBadge status={inv.status} />
                </TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-brand-orange hover:text-brand-orange-500"
                    onClick={() => toast.success(`Downloading ${inv.number} (demo)`)}
                  >
                    <Download className="mr-1.5 h-4 w-4" aria-hidden />
                    PDF
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
