'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Loader2, Plane, Ship } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type Mode = 'air' | 'sea';

export function QuickQuoteCard({ className }: { className?: string }) {
  const [mode, setMode] = useState<Mode>('air');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({
      mode,
      origin: origin.trim(),
      destination: destination.trim(),
    });
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push(`/quote?${params.toString()}`);
    }, 400);
  }

  return (
    <div
      className={cn(
        'rounded-2xl border border-white/10 bg-navy-800/80 p-6 shadow-2xl backdrop-blur',
        className
      )}
    >
      <h2 className="font-heading text-lg font-semibold text-white">Get an instant quote</h2>
      <p className="mt-1 text-sm text-slate-300">
        Tell us the route and mode — a specialist responds within 4 working hours.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2 rounded-lg bg-navy-900/60 p-1">
        {(['air', 'sea'] as Mode[]).map((m) => {
          const Icon = m === 'air' ? Plane : Ship;
          const active = mode === m;
          return (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={cn(
                'flex items-center justify-center gap-2 rounded-md py-2 text-sm font-medium transition-all',
                active
                  ? 'bg-brand-orange text-white shadow'
                  : 'text-slate-300 hover:text-white'
              )}
              aria-pressed={active}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {m === 'air' ? 'Air Freight' : 'Sea Freight'}
            </button>
          );
        })}
      </div>

      <form onSubmit={onSubmit} className="mt-4 space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="qq-origin" className="mb-1 block text-xs font-medium text-slate-300">
              From
            </label>
            <Input
              id="qq-origin"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              placeholder="e.g. Guangzhou"
              required
              className="h-10 border-white/15 bg-white/5 text-white placeholder:text-slate-400 focus-visible:border-brand-orange focus-visible:ring-brand-orange/40"
            />
          </div>
          <div>
            <label htmlFor="qq-destination" className="mb-1 block text-xs font-medium text-slate-300">
              To
            </label>
            <Input
              id="qq-destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. Dar es Salaam"
              required
              className="h-10 border-white/15 bg-white/5 text-white placeholder:text-slate-400 focus-visible:border-brand-orange focus-visible:ring-brand-orange/40"
            />
          </div>
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-brand-orange text-white hover:bg-brand-orange-500"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
              Preparing...
            </>
          ) : (
            <>
              Continue to full quote
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </>
          )}
        </Button>
      </form>

      <p className="mt-3 text-center text-xs text-slate-400">
        No account needed. We respond within 4 working hours.
      </p>
    </div>
  );
}
