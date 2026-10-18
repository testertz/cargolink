'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/shared/page-header';
import { BlogCard } from '@/components/shared/blog-card';
import { CTABanner } from '@/components/shared/cta-banner';
import { posts, postCategories } from '@/data/posts';
import { cn } from '@/lib/utils';

export default function BlogPage() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const catOk = category === 'All' || p.category === category;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  return (
    <>
      <PageHeader
        title="Shipping guides & insights"
        description="Practical freight knowledge for Tanzanian importers and exporters — written by the team that moves the cargo."
        crumbs={[{ title: 'Blog' }]}
      />

      <section className="py-14">
        <div className="container-page">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
              {postCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
                    category === c
                      ? 'border-brand-orange bg-brand-orange text-white'
                      : 'text-muted-foreground hover:border-brand-orange hover:text-brand-orange'
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="relative lg:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search articles"
                className="pl-9"
              />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="rounded-xl border border-dashed py-16 text-center">
              <p className="font-heading text-lg font-semibold">No articles found</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Try a different search term or category.
              </p>
            </div>
          )}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
