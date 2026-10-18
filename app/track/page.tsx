import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Anchor,
  ArrowRight,
  CalendarDays,
  Boxes,
  Building2,
  Clock,
  FileWarning,
  Plane,
  SearchX,
  Weight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { PageHeader } from '@/components/shared/page-header';
import { TrackingTimeline } from '@/components/shared/tracking-timeline';
import { StatusBadge } from '@/components/shared/status-badge';
import { CTABanner } from '@/components/shared/cta-banner';
import { getShipmentByReference } from '@/data/mock';

export const metadata: Metadata = {
  title: 'Track Shipment',
  description:
    'Track your CargoLink shipment by air waybill, bill of lading or tracking number. Try the demo number CRG123456.',
};

function TrackResult({ ref: trackingRef }: { ref: string }) {
  const shipment = getShipmentByReference(trackingRef);

  if (!shipment) {
    return (
      <Card className="mx-auto max-w-xl text-center">
        <CardContent className="flex flex-col items-center gap-4 p-10">
          <SearchX className="h-12 w-12 text-muted-foreground" aria-hidden />
          <div>
            <h2 className="font-heading text-xl font-semibold">Tracking number not found</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              We couldn&apos;t find a shipment with reference{' '}
              <span className="font-mono font-medium text-foreground">{trackingRef}</span>. Double
              check the number, or contact our team and we&apos;ll trace it for you.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="outline">
              <Link href="/contact">Contact support</Link>
            </Button>
            <Button asChild className="bg-brand-orange text-white hover:bg-brand-orange-500">
              <Link href="/quote">Request a quote</Link>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Demo tip: try the tracking number <span className="font-mono">CRG123456</span>
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
      {/* Summary card */}
      <Card className="h-fit">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-mono text-lg">{shipment.reference}</CardTitle>
            <StatusBadge status={shipment.status} />
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">From</p>
              <p className="mt-1 font-medium">{shipment.origin}</p>
            </div>
            <ArrowRight className="mt-4 h-4 w-4 shrink-0 text-brand-orange" aria-hidden />
            <div className="text-right">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">To</p>
              <p className="mt-1 font-medium">{shipment.destination}</p>
            </div>
          </div>
          <Separator />
          <dl className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <dt className="flex items-center gap-2 text-muted-foreground">
                {shipment.mode === 'air' ? (
                  <Plane className="h-4 w-4" aria-hidden />
                ) : (
                  <Anchor className="h-4 w-4" aria-hidden />
                )}
                Mode
              </dt>
              <dd className="font-medium">
                {shipment.mode === 'air' ? 'Air Freight' : `Sea Freight${shipment.detail ? ` (${shipment.detail})` : ''}`}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="flex items-center gap-2 text-muted-foreground">
                <Building2 className="h-4 w-4" aria-hidden />
                Carrier
              </dt>
              <dd className="font-medium">{shipment.carrier}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="flex items-center gap-2 text-muted-foreground">
                <Weight className="h-4 w-4" aria-hidden />
                Weight
              </dt>
              <dd className="font-medium">
                {shipment.weightKg.toLocaleString()} kg
                {shipment.pieces > 0 && ` · ${shipment.pieces} pcs`}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="flex items-center gap-2 text-muted-foreground">
                <Boxes className="h-4 w-4" aria-hidden />
                Declared value
              </dt>
              <dd className="font-medium">{shipment.declaredValue}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="flex items-center gap-2 text-muted-foreground">
                <CalendarDays className="h-4 w-4" aria-hidden />
                Departed
              </dt>
              <dd className="font-medium">{shipment.etd}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" aria-hidden />
                Estimated arrival
              </dt>
              <dd className="font-medium text-brand-orange">{shipment.eta}</dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      {/* Timeline */}
      <div>
        <h2 className="mb-6 font-heading text-xl font-semibold">Shipment progress</h2>
        <TrackingTimeline milestones={shipment.milestones} />
      </div>
    </div>
  );
}

export default function TrackPage({
  searchParams,
}: {
  searchParams?: { ref?: string };
}) {
  const initialRef = searchParams?.ref ?? '';

  return (
    <>
      <PageHeader
        title="Track your shipment"
        description="Enter your tracking number, air waybill (AWB) or bill of lading (B/L). Demo: try CRG123456."
        crumbs={[{ title: 'Track' }]}
      />
      <section className="py-14">
        <div className="container-page">
          {/* Progressive-enhancement style: a plain form navigates back with ?ref */}
          <form action="/track" method="get" className="mx-auto mb-10 flex max-w-xl gap-2">
            <label htmlFor="ref" className="sr-only">
              Tracking number
            </label>
            <Input
              id="ref"
              name="ref"
              defaultValue={initialRef}
              placeholder="e.g. CRG123456"
              required
            />
            <Button type="submit" className="bg-navy text-white hover:bg-navy-600">
              Track
            </Button>
          </form>

          {initialRef ? (
            <TrackResult ref={initialRef} />
          ) : (
            <div className="mx-auto max-w-xl rounded-xl border bg-card p-8 text-center">
              <FileWarning className="mx-auto h-10 w-10 text-brand-orange" aria-hidden />
              <h2 className="mt-3 font-heading text-lg font-semibold">
                Enter a tracking number above
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                You&apos;ll see a live timeline from booking to delivery, shipment details and the
                estimated arrival date.
              </p>
            </div>
          )}
        </div>
      </section>
      <CTABanner />
    </>
  );
}
