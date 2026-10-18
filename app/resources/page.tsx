import type { Metadata } from 'next';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PageHeader } from '@/components/shared/page-header';
import { SectionHeading } from '@/components/shared/section-heading';
import { FAQAccordion } from '@/components/shared/faq-accordion';
import { CTABanner } from '@/components/shared/cta-banner';
import { DownloadsTab } from '@/components/sections/downloads-tab';
import { faqs } from '@/data/faqs';

export const metadata: Metadata = {
  title: 'Resources',
  description:
    'Freight FAQs, downloadable documents, shipping guides and a glossary of logistics terms for Tanzanian importers and exporters.',
};

const glossary = [
  { term: 'AWB (Air Waybill)', def: 'The contract of carriage and receipt for air cargo. Non-negotiable, issued by the airline or its agent.' },
  { term: 'B/L (Bill of Lading)', def: 'The sea freight equivalent of the AWB — receipt, contract and (in original form) document of title.' },
  { term: 'CBM', def: 'Cubic metre. Length x width x height in metres; the unit used to price LCL sea freight space.' },
  { term: 'CFS', def: 'Container Freight Station — where LCL cargo is consolidated into and deconsolidated out of containers.' },
  { term: 'Demurrage', def: 'Charges for a container left at the port beyond its free days after discharge.' },
  { term: 'Detention', def: 'Charges for keeping the carrier\'s container outside the port beyond the allowed free days.' },
  { term: 'EXW', def: 'Incoterm "Ex Works": buyer arranges everything from the seller\'s premises onward.' },
  { term: 'FOB', def: 'Incoterm "Free On Board": seller delivers onto the vessel and clears exports; buyer pays main freight and import.' },
  { term: 'CIF', def: 'Incoterm "Cost, Insurance and Freight": seller pays freight and insurance to destination port.' },
  { term: 'DDP', def: 'Incoterm "Delivered Duty Paid": seller delivers to the buyer with all duties paid.' },
  { term: 'FCL', def: 'Full Container Load — you rent an entire container (20ft, 40ft, high-cube, reefer...).' },
  { term: 'LCL', def: 'Less than Container Load — your cargo shares a container with other shippers; priced per CBM.' },
  { term: 'TANCIS', def: 'Tanzania Customs Integrated System — the TRA platform for lodging import/export declarations.' },
  { term: 'PVoC', def: 'Pre-Export Verification of Conformity — inspection certificate required for many goods before shipment.' },
  { term: 'Incoterms', def: 'ICC trade terms defining buyer/seller responsibilities for transport, cost and risk.' },
  { term: 'ULD', def: 'Unit Load Device — pallets and containers used to load cargo onto aircraft.' },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        title="Resources"
        description="Answers, checklists, guides and the vocabulary of freight — everything to help you ship with confidence."
        crumbs={[{ title: 'Resources' }]}
      />

      <section className="py-14">
        <div className="container-page">
          <Tabs defaultValue="faq">
            <TabsList className="mb-8 flex h-auto flex-wrap">
              <TabsTrigger value="faq">FAQ</TabsTrigger>
              <TabsTrigger value="downloads">Downloads</TabsTrigger>
              <TabsTrigger value="guides">Shipping Guides</TabsTrigger>
              <TabsTrigger value="glossary">Glossary</TabsTrigger>
            </TabsList>

            <TabsContent value="faq" className="max-w-3xl">
              <FAQAccordion items={faqs} />
            </TabsContent>

            <TabsContent value="downloads">
              <DownloadsTab />
            </TabsContent>

            <TabsContent value="guides" className="max-w-3xl space-y-4">
              <SectionHeading align="left" title="Popular guides from our blog" />
              {[
                { title: 'FCL vs LCL: Which Container Option Is Right?', slug: 'fcl-vs-lcl-which-is-right' },
                { title: 'Air Freight from China to Tanzania: A Practical Guide', slug: 'air-freight-china-to-tanzania-guide' },
                { title: 'Incoterms Explained: EXW, FOB, CIF and DDP', slug: 'incoterms-explained-importers' },
                { title: 'How to Calculate CBM and Volumetric Weight', slug: 'calculating-cbm-volumetric-weight' },
                { title: 'East Africa Transit Cargo via Dar es Salaam', slug: 'east-africa-transit-cargo-guide' },
              ].map((g) => (
                <a
                  key={g.slug}
                  href={`/blog/${g.slug}`}
                  className="flex items-center justify-between rounded-xl border bg-card p-4 transition-colors hover:border-brand-orange"
                >
                  <span className="font-medium">{g.title}</span>
                  <span className="text-sm text-brand-orange">Read &rarr;</span>
                </a>
              ))}
            </TabsContent>

            <TabsContent value="glossary">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {glossary.map((g) => (
                  <div key={g.term} className="rounded-xl border bg-card p-5">
                    <h3 className="font-heading font-semibold text-brand-orange">{g.term}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.def}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
