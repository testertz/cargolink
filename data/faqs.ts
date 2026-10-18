import { Faq } from '@/types';

export const faqs: Faq[] = [
  { category: 'General', q: 'How do I get a shipping quote?', a: 'Use the multi-step quote form on our website, WhatsApp us, or call our office. Provide the origin, destination, mode (air or sea), and cargo details — we respond within 4 working hours.' },
  { category: 'General', q: 'What is the difference between FCL and LCL?', a: 'FCL (Full Container Load) means you rent an entire container. LCL (Less than Container Load) means your cargo shares a container with others and you pay only for the space you use.' },
  { category: 'General', q: 'Do you ship personal effects?', a: 'Yes. We move household goods and personal effects both internationally and within East Africa, including packing, documentation and clearance.' },
  { category: 'Air Freight', q: 'How is air freight cost calculated?', a: 'Airlines charge by chargeable weight — the greater of actual weight and volumetric weight (L x W x H in cm / 6000). Fuel and security surcharges are added on top.' },
  { category: 'Air Freight', q: 'Can I fly cargo as baggage allowance instead?', a: 'For small shipments under about 45 kg, checked baggage can be cheaper. Above that, air freight consolidation is usually more economical and includes handling.' },
  { category: 'Air Freight', q: 'Are dangerous goods allowed by air?', a: 'Many are, under IATA DGR rules with correct packaging, marking and documentation. Lithium batteries, aerosols and chemicals are common — talk to us before packing.' },
  { category: 'Sea Freight', q: 'What does CBM mean?', a: 'Cubic metres: length x width x height of your cargo in metres. It is how LCL sea freight space is measured and priced.' },
  { category: 'Sea Freight', q: 'How long does a container take from China?', a: 'Typically 25-32 days port to port from main Chinese ports to Dar es Salaam, plus 3-5 days of port handling and clearance.' },
  { category: 'Sea Freight', q: 'What is demurrage?', a: 'Demurrage is a charge applied when a container stays at the port beyond the free days after discharge. Pre-arrival documentation and fast clearance avoid it.' },
  { category: 'Customs', q: 'What is TANCIS?', a: 'Tanzania Customs Integrated System — the electronic platform where import and export declarations are lodged with the Tanzania Revenue Authority.' },
  { category: 'Customs', q: 'Do I need a PVoC certificate?', a: 'Most regulated goods imported into Tanzania need a Pre-Export Verification of Conformity certificate from an appointed inspection agency. We advise per product.' },
  { category: 'Customs', q: 'Can you clear cargo at the border posts?', a: 'Yes — we clear at Namanga, Tunduma, Rusumo, Kabanga and other posts, and manage transit bonds for cargo moving beyond Tanzania.' },
  { category: 'Payments', q: 'What payment methods do you accept?', a: 'Bank transfer (TZS or USD), mobile money, and for account clients, 30-day invoicing terms subject to credit approval.' },
  { category: 'Payments', q: 'When do I pay duties and taxes?', a: 'Import duty and VAT must be paid before TRA releases cargo. We confirm the exact amount with you and pay on your behalf, then invoice with receipts attached.' },
  { category: 'Payments', q: 'Is the quoted price final?', a: 'Door-to-door quotes are all-inclusive and fixed for 14 days. Port-to-port freight quotes exclude destination charges, which we list separately so there are no surprises.' },
];
