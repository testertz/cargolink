'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Search } from 'lucide-react';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { getShipmentByReference } from '@/data/mock';

export function TrackingBox({ className }: { className?: string }) {
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) {
      toast.error('Please enter a tracking number.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (getShipmentByReference(value)) {
        router.push(`/track?ref=${encodeURIComponent(value.trim())}`);
      } else {
        toast.error('Tracking number not found. Try the demo number CRG123456.');
      }
    }, 600);
  }

  return (
    <form
      onSubmit={onSubmit}
      role="search"
      aria-label="Track shipment"
      className={className}
    >
      <div className="flex flex-col gap-3 rounded-2xl border bg-card p-4 shadow-2xl sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter tracking / AWB / B/L number (e.g. CRG123456)"
            aria-label="Tracking number"
            className="h-12 border-0 bg-muted/40 pl-10 text-base focus-visible:ring-2 focus-visible:ring-brand-orange/40"
          />
        </div>
        <Button
          type="submit"
          disabled={loading}
          className="h-12 bg-navy px-6 text-white hover:bg-navy-600"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
              Searching...
            </>
          ) : (
            'Track Shipment'
          )}
        </Button>
      </div>
      <p className="mt-2 text-center text-xs text-slate-300 sm:text-left">
        Try the demo reference <span className="font-mono font-medium text-white">CRG123456</span>
      </p>
    </form>
  );
}
