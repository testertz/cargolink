import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TrackingBox } from '@/components/shared/tracking-box';
import { QuickQuoteCard } from '@/components/shared/quick-quote-card';
import { SectionHeading } from '@/components/shared/section-heading';
import { ServiceCard } from '@/components/shared/service-card';
import { StatsCounter } from '@/components/shared/stats-counter';
import { TestimonialCarousel } from '@/components/sections/testimonial-carousel';
import { BlogCard } from '@/components/shared/blog-card';
import { CTABanner } from '@/components/shared/cta-banner';
import { FAQAccordion } from '@/components/shared/faq-accordion';
import { services } from '@/data/services';
import { faqs } from '@/data/faqs';
import { posts } from '@/data/posts';
import { routes } from '@/data/routes';
import { IMAGES } from '@/data/images';
import { site } from '@/lib/site';
import type { LucideIcon } from 'lucide-react';
import {
  Award,
  Building2,
  Clock,
  Factory,
  FileCheck,
  Globe,
  Headset,
  Microscope,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Warehouse,
  Wallet,
} from 'lucide-react';

const features: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Globe, title: 'Truly global reach', text: '45 countries across Asia, Europe, the Gulf, Americas and Africa through vetted partner networks.' },
  { icon: Wallet, title: 'Honest, all-in pricing', text: 'Door-to-door quotes include freight, clearance and delivery — no surprise fees at the destination.' },
  { icon: Clock, title: 'On-time, every time', text: 'Confirmed sailings and flight bookings with proactive milestone updates from pickup to delivery.' },
  { icon: FileCheck, title: 'Licensed customs team', text: 'In-house TRA-licensed clearing agents handle entries, classification and any queries fast.' },
  { icon: ShieldCheck, title: 'Cargo you can trust us with', text: 'Bonded warehousing, insured movements and careful handling of fragile and dangerous goods.' },
  { icon: Headset, title: 'People who answer', text: 'One dedicated contact per account, reachable by phone, email or WhatsApp — including weekends for urgent cargo.' },
];

const steps = [
  { n: '1', title: 'Request a quote', text: 'Tell us the route, mode and cargo details — online, by phone or WhatsApp.' },
  { n: '2', title: 'Confirm booking', text: 'We lock in space on the next flight or vessel and send your booking confirmation.' },
  { n: '3', title: 'Shipping in motion', text: 'We pick up, clear exports and ship — you get updates at every milestone.' },
  { n: '4', title: 'Delivery at destination', text: 'Customs cleared and delivered to the final door, with proof of delivery shared.' },
];

const industries: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ShoppingBag, title: 'Retail & E-commerce', text: 'Restocking shops and fulfilling online orders with door-to-door delivery.' },
  { icon: Factory, title: 'Manufacturing', text: 'Raw materials, machinery and spare parts for factories and workshops.' },
  { icon: Smartphone, title: 'Electronics & Telecom', text: 'Sensitive high-value devices, lithium batteries and network equipment.' },
  { icon: Microscope, title: 'Pharma & Medical', text: 'Temperature-controlled medicine, devices and laboratory supplies.' },
  { icon: Building2, title: 'Construction & Energy', text: 'Project cargo, solar panels and building materials for sites nationwide.' },
  { icon: PackageCheck, title: 'NGO & Diplomatic', text: 'Duty-exempt cargo, relocations and relief shipments handled discreetly.' },
];

const certifications = [
  { code: 'IATA', label: 'Accredited Cargo Agent' },
  { code: 'TRA', label: 'Licensed Clearing Agent' },
  { code: 'ISO 9001', label: 'Quality Management' },
  { code: 'EAC', label: 'Single Customs Territory' },
  { code: 'FIATA', label: 'Forwarding Association' },
  { code: 'TANCIS', label: 'Electronic Lodgement' },
];

const facilities = [
  { title: '8,000 m² bonded warehouse', text: 'Bonded and general storage near the Port of Dar es Salaam, with 24/7 security and CCTV.' },
  { title: 'Container yard & devanning', text: 'On-site container handling, devanning and reefer plug points for temperature-controlled cargo.' },
  { title: 'Pick, pack & labelling', text: 'Value-added fulfilment services including sorting, relabelling and order consolidation.' },
  { title: 'Customs clearing office', text: 'In-house TRA-licensed team lodging entries on TANCIS and resolving queries before demurrage.' },
];

export default function HomePage() {
  const featuredRoutes = routes.slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0">
          <Image
            src={IMAGES.hero}
            alt={IMAGES.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/40" />
        </div>
        <div className="container-page relative pb-28 pt-20 sm:pt-28">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-2xl animate-fade-in">
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">
                Air &amp; Sea Freight — Dar es Salaam, Tanzania
              </p>
              <h1 className="mt-4 font-heading text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
                {site.tagline}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-200">
                Air freight, sea freight, customs clearance and door-to-door delivery between
                Tanzania and China, Dubai, India, Europe and the USA — handled by people who
                answer their phones.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="bg-brand-orange text-white hover:bg-brand-orange-500"
                >
                  <Link href="/quote">
                    Get a Quote
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href="/track">Track Shipment</Link>
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-200">
                {['Licensed clearing agent', 'IATA standards', '8,000 m² bonded warehouse'].map((t) => (
                  <span key={t} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-orange" aria-hidden />
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="animate-fade-in [animation-delay:120ms]">
              <QuickQuoteCard />
            </div>
          </div>
        </div>
        {/* Tracking box overlapping hero bottom */}
        <div className="container-page relative -mt-12 pb-8">
          <TrackingBox />
        </div>
      </section>

      {/* Services overview */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our Services"
            title="Everything your cargo needs, under one roof"
            description="From a single pallet to full charter loads — five core services that cover the entire journey."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((s) => (
              <ServiceCard key={s.slug} slug={s.slug} title={s.title} excerpt={s.excerpt} icon={s.icon} />
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-muted/60 py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why CargoLink"
            title="Six reasons importers and exporters stay with us"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-sky/10 text-brand-sky-600">
                  <f.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="How It Works"
            title="From quote to doorstep in four steps"
          />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li key={s.n} className="relative rounded-xl border bg-card p-6 shadow-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy font-heading text-lg font-bold text-white">
                  {s.n}
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <StatsCounter />

      {/* Global network preview */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Global Network"
            title="Where we ship every week"
            description="A snapshot of our most active trade lanes. See the full network for all ports and airports."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredRoutes.map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-xl border bg-card p-5">
                <div>
                  <p className="font-medium">{r.city}, {r.country}</p>
                  <p className="text-sm text-muted-foreground">{r.port ?? r.airport}</p>
                </div>
                <div className="text-right text-sm">
                  {r.airDays && <p className="text-brand-orange font-medium">Air: {r.airDays}d</p>}
                  {r.seaDays && <p className="text-brand-sky-600 dark:text-brand-sky-300 font-medium">Sea: {r.seaDays}d</p>}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="outline">
              <Link href="/network">
                View full network
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <TestimonialCarousel />

      {/* Industries we serve */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Built for the way Tanzania trades"
            description="From high street retailers to power projects, we move cargo for businesses across every sector."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((it) => (
              <div
                key={it.title}
                className="group rounded-xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange transition-colors group-hover:bg-brand-orange group-hover:text-white">
                  <it.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & accreditations */}
      <section className="bg-navy-800 py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Certifications"
            title="Accredited, licensed and audited"
            description="Our credentials mean your cargo clears faster and travels under recognised standards."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c) => (
              <div
                key={c.code}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-orange text-white">
                  <Award className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <p className="font-heading text-base font-semibold text-white">{c.code}</p>
                  <p className="text-sm text-slate-300">{c.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
            <Image
              src={IMAGES.warehouse}
              alt={IMAGES.warehouseAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Facilities"
              title="An 8,000 m² hub built for cargo"
              description="Located minutes from the Port of Dar es Salaam, our facility handles storage, clearing and final-mile delivery under one roof."
            />
            <ul className="mt-8 space-y-5">
              {facilities.map((f) => (
                <li key={f.title} className="flex gap-4">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-sky/10 text-brand-sky-600">
                    <Warehouse className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="font-heading text-base font-semibold">{f.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-muted/60 py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="FAQ"
            title="Answers to common shipping questions"
            description="Can't find what you need? Our team is one phone call or WhatsApp away."
          />
          <div className="mx-auto mt-10 max-w-3xl">
            <FAQAccordion items={faqs.filter((f) => f.category === 'General').slice(0, 6)} />
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="outline">
              <Link href="/resources">See all FAQs</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Latest posts */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading align="left" eyebrow="Blog" title="Shipping guides & insights" />
            <Button asChild variant="ghost" className="text-brand-orange hover:text-brand-orange-500">
              <Link href="/blog">
                All articles
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 3).map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
