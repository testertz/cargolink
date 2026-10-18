import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import { IMAGES } from '@/data/images';

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      {/* Form side */}
      <div className="flex items-center justify-center px-4 py-14 sm:px-8">
        <div className="w-full max-w-md">
          <h1 className="font-heading text-2xl font-bold sm:text-3xl">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </div>
      {/* Image side */}
      <div className="relative hidden lg:block">
        <Image
          src={IMAGES.auth}
          alt={IMAGES.authAlt}
          fill
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-navy/20" />
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <h2 className="font-heading text-2xl font-bold">Your cargo, one dashboard</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-200">
            {[
              'Live tracking for every shipment',
              'Quotes, invoices and documents in one place',
              'Instant WhatsApp support from your account team',
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-orange" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
