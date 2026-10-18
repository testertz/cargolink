import { Service } from '@/types';
import { IMAGES } from './images';

export const services: Service[] = [
  {
    slug: 'air-freight',
    title: 'Air Freight',
    shortTitle: 'Air',
    icon: 'Plane',
    excerpt: 'Fast, reliable air cargo from Dar es Salaam to every major hub.',
    description:
      'When time matters, air freight is the answer. CargoLink books capacity on scheduled and chartered flights out of Julius Nyerere International Airport (DAR), connecting your goods to Guangzhou, Dubai, Mumbai, Amsterdam, London and beyond in days, not weeks. We handle export documentation, dangerous goods declarations, and door-to-airport or door-to-door delivery.',
    image: IMAGES.air,
    imageAlt: IMAGES.airAlt,
    benefits: [
      'Daily departures to Gulf, Asian and European hubs',
      'Consolidated and direct airfreight options',
      'IATA-compliant handling of dangerous goods',
      'Temperature-sensitive and perishable cargo expertise',
      'Real-time flight tracking and proactive updates',
      'Airport-to-door final mile in destination countries',
    ],
    process: [
      { title: 'Request & booking', description: 'Send us weights, dimensions and dates. We quote within hours and confirm space on the next suitable flight.' },
      { title: 'Pickup & export', description: 'We collect from your premises, palletise or build ULDs where needed, and lodge export documents with TRA.' },
      { title: 'Flight & transit', description: 'Your cargo departs DAR with a confirmed AWB. You receive milestone alerts from take-off to landing.' },
      { title: 'Arrival & delivery', description: 'Our destination partners clear and deliver to the consignee, or hand over at the destination airport.' },
    ],
    whatWeShip: [
      'Electronics and telecom equipment',
      'Pharmaceuticals and medical supplies',
      'Perishables: flowers, fish, fresh produce',
      'Spare parts and machinery components',
      'Documents and valuable cargo',
      'Dangerous goods (IATA DGR classes)',
    ],
    faqs: [
      { q: 'How fast is air freight from Dar es Salaam?', a: 'Direct services to Dubai and Mumbai arrive next day; European hubs typically take 2-4 days including handling; China takes 4-7 days depending on connections.' },
      { q: 'What is chargeable weight?', a: 'Airlines charge the greater of actual weight and volumetric weight (length x width x height in cm divided by 6000). Our calculator can work this out for you.' },
      { q: 'Can you ship lithium batteries?', a: 'Yes. We handle UN3480, UN3481 and other battery classes under IATA DGR, provided your cells are correctly marked, packed and documented.' },
    ],
  },
  {
    slug: 'sea-freight',
    title: 'Sea Freight',
    shortTitle: 'Sea',
    icon: 'Ship',
    excerpt: 'FCL and LCL ocean shipping through the Port of Dar es Salaam.',
    description:
      'Sea freight moves the bulk of East African trade, and CargoLink books both full container loads (FCL) and less-than-container loads (LCL) through the Port of Dar es Salaam and Tanga. Weekly sailings link Tanzania to China, the Gulf, India and Europe, with inland connections to Zambia, DRC, Malawi, Rwanda, Burundi and Uganda.',
    image: IMAGES.sea,
    imageAlt: IMAGES.seaAlt,
    benefits: [
      'Weekly FCL sailings to Asia, Gulf and Europe',
      'Cost-effective weekly LCL consolidation boxes',
      'Transit cargo services to six landlocked neighbours',
      'Reefer and open-top / flat-rack equipment',
      'Competitive negotiated carrier rates',
      'Full B/L, shipping bill and ISF handling',
    ],
    process: [
      { title: 'Quote & space booking', description: 'Choose FCL or LCL, confirm the sailing window, and we book space with the carrier and issue a shipping order.' },
      { title: 'Stuffing & export', description: 'We arrange container transport, stuffing at your premises or our CFS, and complete port and customs formalities.' },
      { title: 'Ocean transit', description: 'Your container sails on the booked vessel with a Bill of Lading issued. Milestone updates arrive at each port call.' },
      { title: 'Destination handling', description: 'At destination we arrange clearance, deconsolidation for LCL, and delivery to the final door.' },
    ],
    whatWeShip: [
      'General merchandise and retail goods',
      'Machinery, vehicles and heavy equipment',
      'Building materials and project cargo',
      'Agro commodities: cashews, coffee, sesame',
      'Refrigerated and temperature-controlled cargo',
      'Household and office relocations',
    ],
    faqs: [
      { q: 'FCL or LCL — which should I choose?', a: 'If your cargo fills more than about 15 CBM or 6 tonnes, FCL is usually cheaper and safer. Below that, our weekly LCL box lets you pay only for the space you use.' },
      { q: 'How long does sea freight to China take?', a: 'Dar es Salaam to Chinese ports typically runs 25-32 days port to port; to Dubai 12-16 days; to Europe 28-35 days.' },
      { q: 'What equipment sizes do you offer?', a: '20ft, 40ft and 40ft high-cube dry containers, 20ft and 40ft reefers, plus open-top and flat-rack for out-of-gauge cargo.' },
    ],
  },
  {
    slug: 'customs-clearance',
    title: 'Customs Clearance',
    shortTitle: 'Customs',
    icon: 'FileCheck',
    excerpt: 'TRA licensed clearing and forwarding with zero surprises.',
    description:
      'Customs is where shipments win or lose days. Our in-house TRA-licensed clearing team lodges entries, classifies goods under the EAC Common External Tariff, manages duty and VAT assessments, and resolves queries before they become demurrage. We clear at Dar es Salaam port, Julius Nyerere airport, Namanga, Tunduma and other border posts.',
    image: IMAGES.customs,
    imageAlt: IMAGES.customsAlt,
    benefits: [
      'Licensed clearing and forwarding agents',
      'TANCIS electronic lodgement',
      'Correct HS classification and valuation',
      'Duty and VAT calculation before arrival',
      'Pre-arrival clearance to avoid demurrage',
      'Dispute and query resolution support',
    ],
    process: [
      { title: 'Document review', description: 'We collect your invoice, packing list, B/L or AWB, and certificates, and flag any missing papers early.' },
      { title: 'Entry lodgement', description: 'A customs entry is prepared and lodged on TANCIS with the correct HS codes, values and origin.' },
      { title: 'Assessment & payment', description: 'We confirm duty and VAT with you, arrange payment, and handle any TRA queries or verifications.' },
      { title: 'Release & delivery', description: 'Once released, we arrange port or airport exit and onward delivery to your door.' },
    ],
    whatWeShip: [
      'Commercial imports and exports',
      'Diplomatic and NGO duty-exempt cargo',
      'Personal effects and relocations',
      'Transit cargo to neighbouring countries',
      'Temporary imports under bond',
      'EAC single customs territory cargo',
    ],
    faqs: [
      { q: 'How long does clearance take?', a: 'With complete documents lodged pre-arrival, most entries release within 24-48 hours of vessel or flight arrival. Incomplete paperwork is the main cause of delay.' },
      { q: 'Can you clear cargo in neighbouring countries?', a: 'Yes. Through partner agents we clear in Kenya, Uganda, Rwanda, Burundi, Zambia and DRC, and we handle transit bonds to those markets.' },
      { q: 'What documents do I need to import?', a: 'Typically: commercial invoice, packing list, bill of lading or airway bill, certificate of conformity (PVoC), and import permits for regulated goods.' },
    ],
  },
  {
    slug: 'warehousing',
    title: 'Warehousing',
    shortTitle: 'Warehousing',
    icon: 'Warehouse',
    excerpt: 'Secure bonded and general storage with inventory tracking.',
    description:
      'Our 8,000 square metre facility near the Port of Dar es Salaam offers general and bonded warehousing, container yard space, and pick-and-pack services. Whether you need short-term storage before delivery or longer-horizon stock holding with inventory visibility, we keep your goods safe and accounted for.',
    image: IMAGES.warehouse,
    imageAlt: IMAGES.warehouseAlt,
    benefits: [
      '8,000 m² bonded and general storage',
      '24/7 security, CCTV and access control',
      'Fumigation and palletisation services',
      'Inventory management with stock reports',
      'Pick, pack and labelling on request',
      'Container yard and devanning facilities',
    ],
    process: [
      { title: 'Intake & inspection', description: 'Goods are received, counted and condition-checked against your documents before being racked or stacked.' },
      { title: 'Storage', description: 'Cargo is stored in general or bonded areas, with location tracking so any pallet can be found in minutes.' },
      { title: 'Order fulfilment', description: 'When you need stock released, we pick, pack and prepare shipments for local delivery or export.' },
      { title: 'Reporting', description: 'You receive regular stock reports and can request an audit count at any time.' },
    ],
    whatWeShip: [
      'Retail and wholesale stock',
      'Project and exhibition cargo',
      'Import cargo awaiting clearance',
      'Bonded goods awaiting duty payment',
      'Seasonal and overflow inventory',
      'E-commerce order stock',
    ],
    faqs: [
      { q: 'What is bonded warehousing?', a: 'Bonded storage holds imported goods under customs control before duty is paid — useful when you want to defer duties or re-export cargo.' },
      { q: 'Is there a minimum storage period?', a: 'No minimum. Storage is billed per pallet or per CBM per day for short stays, with discounted monthly rates for longer terms.' },
      { q: 'Can I visit and inspect my stock?', a: 'Absolutely. Clients can visit during working hours or request photo and count verification remotely.' },
    ],
  },
  {
    slug: 'door-to-door',
    title: 'Door-to-Door Delivery',
    shortTitle: 'Door-to-Door',
    icon: 'Truck',
    excerpt: 'One contract, one invoice, from origin to final destination.',
    description:
      'Door-to-door takes the complexity off your desk. We manage the full chain — pickup at origin, export clearance, main carriage by air or sea, import clearance and final delivery — under one quote, one invoice and one point of contact. Popular lanes include China to Dar es Salaam, Dubai to Dar es Salaam and intra-East Africa trucking.',
    image: IMAGES.doorToDoor,
    imageAlt: IMAGES.doorToDoorAlt,
    benefits: [
      'Single point of accountability end to end',
      'All-inclusive pricing with no hidden fees',
      'Origin pickup via vetted partner networks',
      'Import clearance handled by our own team',
      'Last-mile delivery across Tanzania',
      'One tracking reference for the whole journey',
    ],
    process: [
      { title: 'Pickup at origin', description: 'A vetted origin partner collects from your supplier and delivers to the port or airport.' },
      { title: 'Export & main carriage', description: 'Export formalities are completed and the cargo ships by air or sea on a confirmed schedule.' },
      { title: 'Import clearance', description: 'Our TRA-licensed team clears the cargo on arrival — duties, taxes and any permits handled for you.' },
      { title: 'Final delivery', description: 'We deliver to your warehouse, shop or site, with proof of delivery shared the same day.' },
    ],
    whatWeShip: [
      'E-commerce and online orders',
      'Machinery and workshop equipment',
      'Retail replenishment stock',
      'Personal effects and relocations',
      'Solar equipment and energy products',
      'Medical and laboratory supplies',
    ],
    faqs: [
      { q: 'Does the price include everything?', a: 'Yes — freight, clearance, duties estimate, terminal handling and delivery are quoted up front. Only unusual charges (e.g. TRA verification) are passed on at cost with receipts.' },
      { q: 'Which origins do you cover?', a: 'Mostly China, UAE, India, Turkey, Europe and the USA, plus intra-East Africa. Other origins are quoted case by case.' },
      { q: 'How do I pay?', a: 'Freight can be prepaid or collect; local charges are invoiced in TZS before final delivery. Bank transfer and mobile money accepted.' },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
