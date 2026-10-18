import type { Metadata } from 'next';
import { Briefcase, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import { SectionHeading } from '@/components/shared/section-heading';
import { CTABanner } from '@/components/shared/cta-banner';
import { openRoles } from '@/data/mock';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join CargoLink in Dar es Salaam. Current openings in customs, air freight, sales, warehousing and customer service.',
};

export default function CareersPage() {
  return (
    <>
      <PageHeader
        title="Careers at CargoLink"
        description="We're a team that answers phones, solves problems and ships on time. Sound like you? See our open roles."
        crumbs={[{ title: 'Careers' }]}
      />

      <section className="py-14">
        <div className="container-page">
          <SectionHeading
            eyebrow="Open positions"
            title={`${openRoles.length} roles currently open`}
            description="Send your CV and a short note to careers@cargolink.co.tz, quoting the role title."
          />
          <div className="mx-auto mt-10 max-w-3xl space-y-4">
            {openRoles.map((r) => (
              <div
                key={r.title}
                className="flex flex-col gap-4 rounded-xl border bg-card p-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="flex items-center gap-2 font-heading text-lg font-semibold">
                    <Briefcase className="h-4 w-4 text-brand-orange" aria-hidden />
                    {r.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" aria-hidden /> {r.location}
                    <span aria-hidden>&middot;</span> {r.team}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary">{r.type}</Badge>
                  <Button asChild variant="outline" size="sm">
                    <a href={`mailto:${site.email}?subject=Application: ${encodeURIComponent(r.title)}`}>
                      Apply
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner title="Don't see your role?" description="We're always happy to hear from talented people in logistics. Send an open application." />
    </>
  );
}
