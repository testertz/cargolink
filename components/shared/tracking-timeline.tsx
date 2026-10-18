import { CheckCircle2, Circle, MapPin, Radio } from 'lucide-react';
import { Milestone } from '@/types';
import { cn } from '@/lib/utils';

export function TrackingTimeline({ milestones }: { milestones: Milestone[] }) {
  return (
    <ol className="relative ml-3 space-y-8 border-l-2 border-border pl-8" aria-label="Shipment progress">
      {milestones.map((m, i) => (
        <li key={i} className="relative">
          <span
            className={cn(
              'absolute -left-[41px] flex h-5 w-5 items-center justify-center',
              m.done ? 'text-success' : 'text-muted-foreground/40'
            )}
          >
            {m.done ? (
              <CheckCircle2 className="h-5 w-5" aria-hidden />
            ) : (
              <Circle className="h-5 w-5" aria-hidden />
            )}
          </span>
          <div
            className={cn(
              'rounded-xl border p-4 transition-colors',
              m.current ? 'border-brand-orange bg-brand-orange/5' : 'bg-card'
            )}
            aria-current={m.current ? 'step' : undefined}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-2 font-heading font-semibold">
                {m.current && <Radio className="h-4 w-4 animate-pulse text-brand-orange" aria-hidden />}
                {m.label}
              </p>
              <time className="text-sm text-muted-foreground">{m.date}</time>
            </div>
            {m.location && (
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {m.location}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
