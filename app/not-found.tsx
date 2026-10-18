import Link from 'next/link';
import { Compass, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center py-20">
      <div className="container-page max-w-lg text-center">
        <p className="font-heading text-7xl font-bold text-brand-orange">404</p>
        <h1 className="mt-4 font-heading text-2xl font-bold sm:text-3xl">
          This page went off-route
        </h1>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get
          your cargo (and you) back on track.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild className="bg-brand-orange text-white hover:bg-brand-orange-500">
            <Link href="/">
              <Home className="mr-2 h-4 w-4" aria-hidden />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/track">
              <Compass className="mr-2 h-4 w-4" aria-hidden />
              Track a Shipment
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
