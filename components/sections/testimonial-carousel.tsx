'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/shared/section-heading';
import { testimonials } from '@/data/testimonials';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  return (
    <section className="bg-muted/60 py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading eyebrow="Testimonials" title="What our clients say" />
        <div className="mx-auto mt-10 max-w-3xl rounded-xl border bg-card p-8 text-center shadow-sm">
          <Quote className="mx-auto h-8 w-8 text-brand-orange" aria-hidden />
          <blockquote className="mt-4 text-lg leading-relaxed text-foreground">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <div className="mt-6 flex flex-col items-center gap-2">
            <Avatar>
              <AvatarFallback className="bg-navy text-white">{t.name.split(' ').map((w) => w[0]).join('')}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">{t.name}</p>
              <p className="text-sm text-muted-foreground">{t.role}, {t.company}</p>
            </div>
            <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < t.rating ? 'fill-warning text-warning' : 'text-muted'}`}
                  aria-hidden
                />
              ))}
            </div>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous testimonial"
            onClick={() => setIndex((index - 1 + testimonials.length) % testimonials.length)}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden />
          </Button>
          <div className="flex gap-1.5" role="tablist" aria-label="Choose testimonial">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-brand-orange' : 'w-2 bg-muted-foreground/30'}`}
              />
            ))}
          </div>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next testimonial"
            onClick={() => setIndex((index + 1) % testimonials.length)}
          >
            <ChevronRight className="h-4 w-4" aria-hidden />
          </Button>
        </div>
      </div>
    </section>
  );
}
