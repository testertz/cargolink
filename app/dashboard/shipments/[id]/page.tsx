import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { StatusBadge } from '@/components/shared/status-badge';
import { TrackingTimeline } from '@/components/shared/tracking-timeline';
import { shipments } from '@/data/mock';

export function generateStaticParams() {
  return shipments.map((s) => ({ id: s.id }));
}

export default function ShipmentDetailPage({ params }: { params: { id: string } }) {
  const shipment = shipments.find((s) => s.id === params.id);
  if (!shipment) notFound();

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm" className="text-brand-orange hover:text-brand-orange-500">
        <Link href="/dashboard/shipments">
          <ArrowLeft className="mr-2 h-4 w-4" aria-hidden />
          All shipments
        </Link>
      </Button>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-mono font-heading text-2xl font-bold">{shipment.reference}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {shipment.origin} → {shipment.destination}
          </p>
        </div>
        <StatusBadge status={shipment.status} />
      </div>

      <div className="grid gap-8 xl:grid-cols-[380px_1fr]">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-base">Shipment details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase text-muted-foreground">From</p>
                <p className="mt-0.5 font-medium">{shipment.origin}</p>
              </div>
              <ArrowRight className="mt-4 h-4 w-4 shrink-0 text-brand-orange" aria-hidden />
              <div className="text-right">
                <p className="text-xs uppercase text-muted-foreground">To</p>
                <p className="mt-0.5 font-medium">{shipment.destination}</p>
              </div>
            </div>
            <Separator />
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Customer</span>
              <span className="font-medium">{shipment.customer}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Mode</span>
              <span className="font-medium">
                {shipment.mode === 'air' ? 'Air Freight' : `Sea Freight${shipment.detail ? ` (${shipment.detail})` : ''}`}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Carrier</span>
              <span className="font-medium">{shipment.carrier}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Weight</span>
              <span className="font-medium">{shipment.weightKg.toLocaleString()} kg · {shipment.pieces} pcs</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Declared value</span>
              <span className="font-medium">{shipment.declaredValue}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Departed</span>
              <span className="font-medium">{shipment.etd}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Estimated arrival</span>
              <span className="font-medium text-brand-orange">{shipment.eta}</span>
            </div>
          </CardContent>
        </Card>

        <div>
          <h2 className="mb-6 font-heading text-xl font-semibold">Progress</h2>
          <TrackingTimeline milestones={shipment.milestones} />
        </div>
      </div>
    </div>
  );
}
