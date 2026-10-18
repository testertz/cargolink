export type ShippingMode = 'air' | 'sea';
export type SeaMode = 'FCL' | 'LCL';

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  icon: string;
  excerpt: string;
  description: string;
  image: string;
  imageAlt: string;
  benefits: string[];
  process: { title: string; description: string }[];
  whatWeShip: string[];
  faqs: { q: string; a: string }[];
}

export interface TradeRoute {
  id: string;
  country: string;
  city: string;
  port?: string;
  airport?: string;
  region: string;
  mode: 'air' | 'sea' | 'both';
  airDays?: number;
  seaDays?: number;
}

export interface Milestone {
  label: string;
  date: string;
  done: boolean;
  current: boolean;
  location?: string;
}

export type ShipmentStatus =
  | 'Booked'
  | 'Picked Up'
  | 'In Transit'
  | 'Customs'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Pending';

export interface Shipment {
  id: string;
  reference: string;
  customer: string;
  mode: ShippingMode;
  detail?: SeaMode;
  origin: string;
  destination: string;
  status: ShipmentStatus;
  etd: string;
  eta: string;
  weightKg: number;
  pieces: number;
  declaredValue: string;
  carrier: string;
  milestones: Milestone[];
}

export type InvoiceStatus = 'Paid' | 'Unpaid' | 'Overdue';

export interface Invoice {
  id: string;
  number: string;
  shipmentRef: string;
  customer: string;
  amount: number;
  currency: string;
  issued: string;
  due: string;
  status: InvoiceStatus;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export interface Faq {
  q: string;
  a: string;
  category: 'General' | 'Air Freight' | 'Sea Freight' | 'Customs' | 'Payments';
}

export interface PostSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  author: string;
  sections: PostSection[];
}

export interface QuotePayload {
  mode: ShippingMode;
  seaMode?: SeaMode;
  cargoType: string;
  origin: string;
  destination: string;
  pickupDate: string;
  incoterm: string;
  weight: number;
  length: number;
  width: number;
  height: number;
  quantity: number;
  value: string;
  specialHandling: string[];
  name: string;
  email: string;
  phone: string;
  company?: string;
  notes?: string;
}
