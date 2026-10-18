import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, PackageCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import { SectionHeading } from '@/components/shared/section-heading';
import { FAQAccordion } from '@/components/shared/faq-accordion';
import { CTABanner } from '@/components/shared/cta-banner';
import { getService, services } from '@/data/services';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const service = getService(params.slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.excerpt,
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.excerpt,
    provider: { '@type': 'Organization', name: 'CargoLink Freight Ltd.' },
    areaServed: 'Tanzania and international',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader
        title={service.title}
        description={service.excerpt}
        crumbs={[{ title: 'Services', href: '/services' }, { title: service.title }]}
      />

      <section className="py-14">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading align="left" title="Overview" />
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {service.description}
            </p>
            <Button
              asChild
              className="mt-6 bg-brand-orange text-white hover:bg-brand-orange-500"
            >
              <Link href="/quote">
                Get a quote for this service
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-muted/60 py-14">
        <div className="container-page">
          <SectionHeading eyebrow="Benefits" title="Why shippers choose this service" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.benefits.map((b) => (
              <li key={b} className="flex gap-3 rounded-xl border bg-card p-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" aria-hidden />
                <span className="text-sm leading-relaxed">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14">
        <div className="container-page">
          <SectionHeading eyebrow="Process" title="How it works, step by step" />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((p, i) => (
              <li key={p.title} className="rounded-xl border bg-card p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy font-heading text-lg font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-heading text-base font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-muted/60 py-14">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="What we ship" title="Typical cargo on this service" />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {service.whatWeShip.map((w) => (
                <li key={w} className="flex items-center gap-2 text-sm">
                  <PackageCheck className="h-4 w-4 shrink-0 text-brand-sky-600 dark:text-brand-sky-300" aria-hidden />
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading align="left" eyebrow="FAQ" title="Common questions" />
            <div className="mt-8">
              <FAQAccordion items={service.faqs} />
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
