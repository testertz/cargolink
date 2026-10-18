import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Crumb {
  title: string;
  href?: string;
}

export function PageHeader({
  title,
  description,
  crumbs,
  className,
}: {
  title: string;
  description?: string;
  crumbs?: Crumb[];
  className?: string;
}) {
  return (
    <section className={cn('bg-navy py-14 text-white sm:py-16', className)}>
      <div className="container-page">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-300">
              <li>
                <Link href="/" className="hover:text-brand-orange">Home</Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-1">
                  <ChevronRight className="h-4 w-4 text-slate-500" aria-hidden />
                  {c.href ? (
                    <Link href={c.href} className="hover:text-brand-orange">{c.title}</Link>
                  ) : (
                    <span aria-current="page" className="text-white">{c.title}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="max-w-3xl font-heading text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
