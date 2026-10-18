import type { Metadata } from 'next';
import Image from 'next/image';
import { Award, Clock, Compass, Eye, HeartHandshake, Scale, ShieldCheck } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { PageHeader } from '@/components/shared/page-header';
import { SectionHeading } from '@/components/shared/section-heading';
import { StatsCounter } from '@/components/shared/stats-counter';
import { CTABanner } from '@/components/shared/cta-banner';
import { team } from '@/data/testimonials';
import { IMAGES } from '@/data/images';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'CargoLink is a Dar es Salaam based freight forwarder with 15 years of experience moving cargo by air and sea. IATA, FIATA and TRA licensed.',
};

const values2 = [
  { icon: Scale, title: 'Integrity first', text: 'Honest quotes, correct declarations, receipts for every charge. We build relationships, not invoices.' },
  { icon: Clock, title: 'Reliability', text: 'Sailings and flights we confirm are sailings and flights that move. On-time is the baseline, not the goal.' },
  { icon: HeartHandshake, title: 'Partnership', text: 'We act as your logistics department — proactive advice, honest trade-offs, no jargon.' },
  { icon: ShieldCheck, title: 'Care for cargo', text: 'Fragile, perishable or dangerous — every consignment gets the handling it deserves.' },
  { icon: Compass, title: 'Local knowledge', text: 'East African corridors, borders and regulations are our home ground. We navigate them daily.' },
  { icon: Award, title: 'Continuous improvement', text: 'We review every shipment post-delivery and feed lessons straight back into operations.' },
];

const timeline = [
  { year: '2009', title: 'Founded in Dar es Salaam', text: 'CargoLink starts as a two-person customs clearing desk near the Port of Dar es Salaam.' },
  { year: '2012', title: 'Sea freight division launched', text: 'First weekly LCL consolidation box to China opens affordable shipping to SMEs.' },
  { year: '2015', title: 'FIATA membership', text: 'Recognised internationally; partner network expands to 30+ countries.' },
  { year: '2017', title: 'Bonded warehouse opens', text: '8,000 m² facility with bonded and general storage near the port.' },
  { year: '2020', title: 'Air freight expansion', text: 'Dedicated air desk established; perishable exports scale to Europe and the Gulf.' },
  { year: '2024', title: 'Digital client portal', text: 'Clients get self-service tracking, quotes, invoices and documents in one dashboard.' },
];

const certifications = [
  { title: 'IATA', text: 'Accredited air cargo agent working to IATA standards.' },
  { title: 'FIATA', text: 'International federation member since 2015.' },
  { title: 'TRA Licensed', text: 'Licensed customs clearing and forwarding agent.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Fifteen years of moving East African cargo"
        description="What began as a small clearing desk by the port is now a full-service freight forwarder trusted by importers and exporters across the region."
        crumbs={[{ title: 'About' }]}
      />

      <section className="py-14">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image src={IMAGES.team} alt={IMAGES.teamAlt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <SectionHeading align="left" title="Our story" />
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                CargoLink was founded in {site.founded} by {team[0].name}, after a decade inside
                the shipping lines. The frustration was simple: too many East African traders were
                paying too much for freight they didn&apos;t understand, from forwarders who never
                answered the phone.
              </p>
              <p>
                We built the company around the opposite habits — honest all-inclusive pricing,
                one accountable contact per client, and clearance done in-house by our own
                licensed team. Today CargoLink moves thousands of shipments a year by air and sea,
                with a bonded warehouse and a partner network spanning 45 countries.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/60 py-14">
        <div className="container-page grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border bg-card p-8">
            <Eye className="h-8 w-8 text-brand-orange" aria-hidden />
            <h2 className="mt-4 font-heading text-xl font-semibold">Our vision</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              To be East Africa&apos;s most trusted freight partner — the company traders
              recommend to each other without being asked.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-8">
            <Compass className="h-8 w-8 text-brand-orange" aria-hidden />
            <h2 className="mt-4 font-heading text-xl font-semibold">Our mission</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              To make international shipping simple, transparent and dependable for African
              importers and exporters, from single pallets to project cargo.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container-page">
          <SectionHeading eyebrow="Values" title="What we stand for" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values2.map((v) => (
              <div key={v.title} className="rounded-xl border bg-card p-6">
                <v.icon className="h-6 w-6 text-brand-orange" aria-hidden />
                <h3 className="mt-3 font-heading text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsCounter />

      <section className="py-14">
        <div className="container-page">
          <SectionHeading eyebrow="Milestones" title="Our journey" />
          <ol className="mx-auto mt-10 max-w-3xl space-y-8 border-l-2 border-border pl-8">
            {timeline.map((t) => (
              <li key={t.year} className="relative">
                <span className="absolute -left-[45px] flex h-6 w-6 items-center justify-center rounded-full bg-brand-orange text-xs font-bold text-white">
                  {t.year.slice(2)}
                </span>
                <p className="font-mono text-sm font-semibold text-brand-orange">{t.year}</p>
                <h3 className="mt-1 font-heading text-lg font-semibold">{t.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-muted/60 py-14">
        <div className="container-page">
          <SectionHeading eyebrow="Team" title="The people behind CargoLink" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <div key={m.name} className="rounded-xl border bg-card p-6 text-center">
                <Avatar className="mx-auto h-16 w-16">
                  <AvatarFallback className="bg-navy text-lg text-white">{m.initials}</AvatarFallback>
                </Avatar>
                <h3 className="mt-3 font-heading font-semibold">{m.name}</h3>
                <p className="text-sm text-brand-orange">{m.role}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container-page">
          <SectionHeading eyebrow="Certifications" title="Licensed and accredited" />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {certifications.map((c) => (
              <div key={c.title} className="rounded-xl border bg-card p-6 text-center">
                <Award className="mx-auto h-8 w-8 text-brand-orange" aria-hidden />
                <h3 className="mt-3 font-heading text-lg font-semibold">{c.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
