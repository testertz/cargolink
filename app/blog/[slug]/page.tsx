import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, CalendarDays, Clock, ListTree, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import { BlogCard } from '@/components/shared/blog-card';
import { CTABanner } from '@/components/shared/cta-banner';
import { getPost, posts } from '@/data/posts';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = getPost(params.slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    author: { '@type': 'Person', name: post.author },
    datePublished: post.date,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader
        title={post.title}
        crumbs={[{ title: 'Blog', href: '/blog' }, { title: post.category }]}
      />

      <article className="py-14">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_260px]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <Badge variant="secondary">{post.category}</Badge>
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4" aria-hidden /> {post.author}
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" aria-hidden /> {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden /> {post.readTime}
              </span>
            </div>
            <div className="relative mt-6 aspect-[16/8] overflow-hidden rounded-xl">
              <Image src={post.image} alt={post.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover" />
            </div>
            <div className="mt-8 space-y-8">
              {post.sections.map((s, i) => (
                <section key={i} id={`section-${i}`}>
                  <h2 className="font-heading text-xl font-bold sm:text-2xl">{s.heading}</h2>
                  {s.paragraphs.map((p, j) => (
                    <p key={j} className="mt-3 leading-relaxed text-muted-foreground">
                      {p}
                    </p>
                  ))}
                  {s.list && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-muted-foreground">
                      {s.list.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
            <div className="mt-10 border-t pt-6">
              <Button asChild variant="ghost" className="text-brand-orange hover:text-brand-orange-500">
                <Link href="/blog">
                  <ArrowLeft className="mr-2 h-4 w-4" aria-hidden />
                  Back to all articles
                </Link>
              </Button>
            </div>
          </div>

          {/* Table of contents */}
          <aside className="top-24 h-fit lg:sticky">
            <nav aria-label="Table of contents" className="rounded-xl border bg-card p-5">
              <p className="flex items-center gap-2 font-heading text-sm font-semibold">
                <ListTree className="h-4 w-4 text-brand-orange" aria-hidden />
                On this page
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {post.sections.map((s, i) => (
                  <li key={i}>
                    <a href={`#section-${i}`} className="text-muted-foreground hover:text-brand-orange">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </article>

      <section className="bg-muted/60 py-14">
        <div className="container-page">
          <h2 className="font-heading text-2xl font-bold">Related articles</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
