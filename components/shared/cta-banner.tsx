import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { site } from '@/lib/site';

export function CTABanner({
  title = 'Ready to move your cargo?',
  description = 'Get a tailored quote within 4 working hours — or chat with our team right now.',
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-navy">
      <div className="container-page flex flex-col items-center gap-6 py-16 text-center">
        <h2 className="max-w-2xl font-heading text-2xl font-bold text-white sm:text-3xl md:text-4xl">
          {title}
        </h2>
        <p className="max-w-xl text-base text-slate-300">{description}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="bg-brand-orange text-white hover:bg-brand-orange-500"
          >
            <Link href="/quote">
              Get a Quote
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
            <a href={site.whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4" aria-hidden />
              WhatsApp Us
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
