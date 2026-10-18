import type { Metadata } from 'next';
import { PageHeader } from '@/components/shared/page-header';
import { QuoteStepper } from '@/components/forms/quote-stepper';

export const metadata: Metadata = {
  title: 'Get a Quote',
  description:
    'Request a tailored air or sea freight quote from CargoLink. Four quick steps, response within 4 working hours.',
};

export default function QuotePage() {
  return (
    <>
      <PageHeader
        title="Request a quote"
        description="Tell us about your shipment in four quick steps. We reply within 4 working hours with a tailored, all-inclusive price."
        crumbs={[{ title: 'Get a Quote' }]}
      />
      <section className="py-14">
        <div className="container-page">
          <QuoteStepper />
        </div>
      </section>
    </>
  );
}
