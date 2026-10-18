import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
import { SectionHeading } from '@/components/shared/section-heading';
import { ServiceCard } from '@/components/shared/service-card';
import { CTABanner } from '@/components/shared/cta-banner';
import { services } from '@/data/services';

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Air freight, sea freight (FCL & LCL), customs clearance, warehousing and door-to-door delivery from Dar es Salaam, Tanzania.',
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Services built around your cargo"
        description="Five core services covering the full journey — by air or by sea, cleared, stored and delivered."
        crumbs={[{ title: 'Services' }]}
      />
      <section className="py-16">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group overflow-hidden rounded-xl border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="relative aspect-[16/9]">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h2 className="font-heading text-lg font-semibold group-hover:text-brand-orange">
                    {s.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.excerpt}</p>
                  <span className="mt-4 inline-flex items-center text-sm font-medium text-brand-orange">
                    Explore service
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
            <div className="flex flex-col items-start justify-center rounded-xl border border-dashed p-6">
              <SectionHeading align="left" title="Not sure which service fits?" description="Answer four quick questions and get a tailored quote within hours." />
              <Link href="/quote" className="mt-4 inline-flex items-center text-sm font-medium text-brand-orange">
                Start a quote
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
