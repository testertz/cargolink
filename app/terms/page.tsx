import type { Metadata } from 'next';
import { PageHeader } from '@/components/shared/page-header';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The terms governing CargoLink freight forwarding and logistics services.',
};

const sections = [
  {
    heading: '1. Scope of these terms',
    paragraphs: [
      'These terms apply to all freight forwarding, customs clearing, warehousing and related services provided by ' + site.legalName + ' ("CargoLink") unless superseded by a signed service agreement.',
      'Each shipment is additionally governed by the applicable standard trading conditions and the carrier\'s own terms of carriage.',
    ],
  },
  {
    heading: '2. Quotes and bookings',
    paragraphs: [
      'Quotes are valid for 14 days unless stated otherwise and are based on the cargo details you provide. Incorrect weights, dimensions or descriptions may lead to adjusted charges.',
      'A booking is confirmed once we issue a booking confirmation in writing.',
    ],
  },
  {
    heading: '3. Payment',
    paragraphs: [
      'Freight and service charges are payable per the invoice terms stated (prepaid, collect, or 30-day account terms for approved credit clients). Late payments may attract interest and suspension of credit facilities.',
      'Import duties and taxes are payable before customs release and are invoiced at cost with supporting receipts.',
    ],
  },
  {
    heading: '4. Cargo liability',
    paragraphs: [
      'Our liability is limited in accordance with the applicable international conventions (Warsaw/Montreal for air, Hague-Visby for sea) and the standard trading conditions governing the mode of transport.',
      'Customers are responsible for accurate declarations; CargoLink is not liable for losses arising from incorrect or incomplete information provided by the customer.',
    ],
  },
  {
    heading: '5. Prohibited and restricted cargo',
    paragraphs: [
      'Customers must not tender dangerous, illegal or restricted goods without full prior written disclosure and compliance with all regulations. Undeclared dangerous goods are rejected and reported to the relevant authorities.',
    ],
  },
  {
    heading: '6. Governing law',
    paragraphs: [
      'These terms are governed by the laws of the United Republic of Tanzania. Disputes are subject to the jurisdiction of the courts of Dar es Salaam.',
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        title="Terms of Service"
        description="Last updated: 1 October 2026"
        crumbs={[{ title: 'Terms of Service' }]}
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
