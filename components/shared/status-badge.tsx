import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const statusStyles: Record<string, string> = {
  Delivered: 'bg-success/10 text-success border-success/30',
  'In Transit': 'bg-brand-sky/10 text-brand-sky-600 border-brand-sky/30',
  'Customs': 'bg-warning/10 text-amber-700 border-warning/30 dark:text-warning',
  'Out for Delivery': 'bg-brand-sky/10 text-brand-sky-600 border-brand-sky/30',
  'Picked Up': 'bg-navy/10 text-navy border-navy/30 dark:bg-navy-500/20 dark:text-navy-100',
  'Booked': 'bg-muted text-muted-foreground border-border',
  'Pending': 'bg-muted text-muted-foreground border-border',
  Paid: 'bg-success/10 text-success border-success/30',
  Overdue: 'bg-destructive/10 text-destructive border-destructive/30',
  Unpaid: 'bg-warning/10 text-amber-700 border-warning/30 dark:text-warning',
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <Badge variant="outline" className={cn('font-medium', statusStyles[status])}>
      {status}
    </Badge>
  );
}
