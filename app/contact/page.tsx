import type { Metadata } from 'next';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
import { SectionHeading } from '@/components/shared/section-heading';
import { ContactForm } from '@/components/forms/contact-form';
import { CTABanner } from '@/components/shared/cta-banner';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact CargoLink in Dar es Salaam — phone, WhatsApp, email and office details. We reply within one working day.',
};

const offices = [
  {
    city: 'Head Office — Dar es Salaam',
    address: site.address,
    phone: site.phone,
    email: site.email,
    hours: 'Mon-Fri 8AM-6PM, Sat 9AM-2PM',
  },
  {
    city: 'Airport Desk — Julius Nyerere Intl',
    address: 'DAR Cargo Terminal, Airport Road, Dar es Salaam',
    phone: '+255 712 345 679',
    email: 'air@cargolink.co.tz',
    hours: 'Mon-Sat 8AM-6PM',
  },
  {
    city: 'Upcountry Desk — Mwanza',
    address: 'Kenyatta Road, Mwanza, Tanzania',
    phone: '+255 712 345 680',
    email: 'mwanza@cargolink.co.tz',
    hours: 'Mon-Fri 8AM-5PM',
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Talk to our team"
        description="Questions about a shipment, a quote or customs? Reach us by phone, WhatsApp, email — or send a message below."
        crumbs={[{ title: 'Contact' }]}
      />

      <section className="py-14">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <div className="rounded-xl border bg-card p-6">
              <SectionHeading align="left" title="Direct contact" />
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" aria-hidden />
                  <div>
                    <p className="font-medium">Phone</p>
                    <a href={site.phoneHref} className="text-muted-foreground hover:text-brand-orange">
                      {site.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" aria-hidden />
                  <div>
                    <p className="font-medium">WhatsApp</p>
                    <a href={site.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-brand-orange">
                      Chat with us
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" aria-hidden />
                  <div>
                    <p className="font-medium">Email</p>
                    <a href={`mailto:${site.email}`} className="text-muted-foreground hover:text-brand-orange">
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" aria-hidden />
                  <div>
                    <p className="font-medium">Opening hours</p>
                    {site.hours.map((h) => (
                      <p key={h.days} className="text-muted-foreground">
                        {h.days}: {h.time}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-xl border">
              {/* Embedded map placeholder */}
              <div className="flex aspect-[16/9] items-center justify-center bg-navy text-center">
                <div className="p-6">
                  <MapPin className="mx-auto h-8 w-8 text-brand-orange" aria-hidden />
                  <p className="mt-2 font-heading font-semibold text-white">
                    {site.address}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Interactive map loads here when the site is live.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <ContactForm />
            <div>
              <SectionHeading align="left" title="Our offices" />
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {offices.map((o) => (
                  <div key={o.city} className="rounded-xl border bg-card p-5">
                    <h3 className="font-heading font-semibold">{o.city}</h3>
                    <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                      {o.address}
                    </p>
                    <p className="mt-1.5 text-sm text-muted-foreground">{o.phone}</p>
                    <p className="text-sm text-muted-foreground">{o.email}</p>
                    <p className="mt-1.5 text-xs text-muted-foreground">{o.hours}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
