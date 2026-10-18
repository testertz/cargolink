import Link from 'next/link';
import { ArrowRight, Plane, Ship, FileCheck, Warehouse, Truck } from 'lucide-react';
const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  Plane,
  Ship,
  FileCheck,
  Warehouse,
  Truck,
};

export function ServiceCard({
  slug,
  title,
  excerpt,
  icon,
}: {
  slug: string;
  title: string;
  excerpt: string;
  icon: string;
}) {
  const Icon = icons[icon] ?? Plane;
  return (
    <Link
      href={`/services/${slug}`}
      className="group flex h-full flex-col rounded-xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange transition-colors group-hover:bg-brand-orange group-hover:text-white">
        <Icon className="h-6 w-6" aria-hidden />
      </span>
      <h3 className="mt-4 font-heading text-lg font-semibold">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{excerpt}</p>
      <span className="mt-4 inline-flex items-center text-sm font-medium text-brand-orange">
        Learn more
        <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}
