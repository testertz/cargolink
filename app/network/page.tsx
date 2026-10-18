'use client';

import { useMemo, useState } from 'react';
import { Plane, Ship, MapPin, Clock3 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PageHeader } from '@/components/shared/page-header';
import { SectionHeading } from '@/components/shared/section-heading';
import { CTABanner } from '@/components/shared/cta-banner';
import { routes, transitRegions } from '@/data/routes';
import { cn } from '@/lib/utils';

type ModeFilter = 'all' | 'air' | 'sea';

export default function NetworkPage() {
  const [mode, setMode] = useState<ModeFilter>('all');
  const [region, setRegion] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return routes.filter((r) => {
      const modeOk =
        mode === 'all' ||
        r.mode === 'both' ||
        (mode === 'air' && r.airDays) ||
        (mode === 'sea' && r.seaDays);
      const regionOk = region === 'All' || r.region === region;
      const q = query.trim().toLowerCase();
      const queryOk =
        !q ||
        r.country.toLowerCase().includes(q) ||
        r.city.toLowerCase().includes(q) ||
        (r.port ?? '').toLowerCase().includes(q) ||
        (r.airport ?? '').toLowerCase().includes(q);
      return modeOk && regionOk && queryOk;
    });
  }, [mode, region, query]);

  return (
    <>
      <PageHeader
        title="Our global network"
        description="26 active trade lanes across 20+ countries. Filter by mode or region to see typical transit times from Dar es Salaam."
        crumbs={[{ title: 'Network' }]}
      />

      <section className="py-14">
        <div className="container-page">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-2" role="group" aria-label="Filter by transport mode">
              {([
                { key: 'all', label: 'All modes', icon: MapPin },
                { key: 'air', label: 'Air freight', icon: Plane },
                { key: 'sea', label: 'Sea freight', icon: Ship },
              ] as const).map((m) => (
                <Button
                  key={m.key}
                  variant={mode === m.key ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setMode(m.key)}
                  className={cn(mode === m.key && 'bg-navy text-white hover:bg-navy-600')}
                >
                  <m.icon className="mr-1.5 h-4 w-4" aria-hidden />
                  {m.label}
                </Button>
              ))}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by region">
                {transitRegions.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegion(r)}
                    className={cn(
                      'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                      region === r
                        ? 'border-brand-orange bg-brand-orange text-white'
                        : 'text-muted-foreground hover:border-brand-orange hover:text-brand-orange'
                    )}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search country, city or port..."
                aria-label="Search network"
                className="sm:w-64"
              />
            </div>
          </div>

          <div className="rounded-xl border bg-card shadow-sm">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Destination</TableHead>
                  <TableHead>Country</TableHead>
                  <TableHead>Port / Airport</TableHead>
                  <TableHead className="text-right">Air (days)</TableHead>
                  <TableHead className="text-right">Sea (days)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-medium">{r.city}</TableCell>
                    <TableCell>{r.country}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {r.port ?? r.airport ?? '—'}
                    </TableCell>
                    <TableCell className="text-right">
                      {r.airDays ? (
                        <span className="font-medium text-brand-orange">{r.airDays}</span>
                      ) : (
                        '—'
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {r.seaDays ? (
                        <span className="font-medium text-brand-sky-600 dark:text-brand-sky-300">
                          {r.seaDays}
                        </span>
                      ) : (
                        '—'
                      )}
                    </TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
                      No routes match your filters. Try clearing the search or choosing another
                      region.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <Clock3 className="h-4 w-4" aria-hidden />
            Transit times are typical port/airport-to-port/airport estimates from Dar es Salaam.
          </p>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
