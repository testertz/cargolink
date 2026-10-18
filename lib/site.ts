export const site = {
  name: 'CargoLink',
  legalName: 'CargoLink Freight Ltd.',
  tagline: 'Moving your cargo across the world, on time',
  description:
    'CargoLink is a Dar es Salaam based freight forwarder offering air freight, sea freight, customs clearance, warehousing and door-to-door delivery between Tanzania and the world.',
  phone: '+255 712 345 678',
  phoneHref: 'tel:+255712345678',
  whatsapp: '255712345678',
  whatsappLink:
    'https://wa.me/255712345678?text=Hello%20CargoLink%2C%20I%20would%20like%20to%20request%20a%20quote.',
  email: 'info@cargolink.co.tz',
  address: 'Plot 12, Nyerere Road, Dar es Salaam, Tanzania',
  postal: 'P.O. Box 12345, Dar es Salaam',
  url: 'https://www.cargolink.co.tz',
  founded: 2009,
  hours: [
    { days: 'Monday - Friday', time: '8:00 AM - 6:00 PM' },
    { days: 'Saturday', time: '9:00 AM - 2:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  socials: {
    facebook: 'https://facebook.com/cargolink',
    linkedin: 'https://linkedin.com/company/cargolink',
    twitter: 'https://twitter.com/cargolink',
  },
  stats: {
    shipments: 12500,
    countries: 45,
    years: 15,
    clients: 950,
  },
};

export const nav = {
  services: [
    { title: 'Air Freight', href: '/services/air-freight', description: 'Fast, reliable global air cargo from Dar es Salaam and Julius Nyerere Intl.' },
    { title: 'Sea Freight', href: '/services/sea-freight', description: 'FCL and LCL ocean shipping through the Port of Dar es Salaam.' },
    { title: 'Customs Clearance', href: '/services/customs-clearance', description: 'TRA licensed clearing and forwarding with zero surprises.' },
    { title: 'Warehousing', href: '/services/warehousing', description: 'Secure bonded and general storage with inventory tracking.' },
    { title: 'Door-to-Door Delivery', href: '/services/door-to-door', description: 'One contract, one invoice, from origin to final destination.' },
  ],
};
