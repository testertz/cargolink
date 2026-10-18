import type { Metadata } from 'next';
import { PageHeader } from '@/components/shared/page-header';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How CargoLink collects, uses and protects your personal data.',
};

const sections = [
  {
    heading: '1. Information we collect',
    paragraphs: [
      'When you request a quote, track a shipment, create an account or contact us, we collect the details you provide: name, company, email, phone number, pickup and delivery addresses, and cargo information.',
      'We also collect basic technical data (browser type, pages visited) to keep the website working well.',
    ],
  },
  {
    heading: '2. How we use your information',
    paragraphs: [
      'Your data is used to prepare quotes, book and move your shipments, complete customs formalities, issue invoices, and communicate updates about your cargo.',
      'We never sell your personal information to third parties.',
    ],
  },
  {
    heading: '3. Sharing with partners',
    paragraphs: [
      'To move your cargo we necessarily share relevant details with airlines, shipping lines, customs authorities (TRA), and destination agents. We share only what each partner needs to perform their part of the service.',
    ],
  },
  {
    heading: '4. Data retention',
    paragraphs: [
      'Shipment and customs records are retained as required by Tanzanian law (typically a minimum of five years). Contact enquiries are kept for up to two years.',
    ],
  },
  {
    heading: '5. Your rights',
    paragraphs: [
      'You may request a copy of the personal data we hold about you, ask us to correct it, or ask us to delete data we are not legally required to keep. Contact us at ' + site.email + ' to exercise these rights.',
    ],
  },
  {
    heading: '6. Cookies',
    paragraphs: [
      'This website uses only essential cookies needed for the site to function and to remember your theme preference. No advertising trackers are used.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        description="Last updated: 1 October 2026"
        crumbs={[{ title: 'Privacy Policy' }]}
      />
      <section className="py-14">
        <div className="container-page max-w-3xl space-y-8">
          {sections.map((s) => (
            <div key={s.heading}>
              <h2 className="font-heading text-xl font-bold">{s.heading}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i} className="mt-3 leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
