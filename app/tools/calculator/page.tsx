'use client';

import { useState } from 'react';
import { Calculator as CalcIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PageHeader } from '@/components/shared/page-header';
import { SectionHeading } from '@/components/shared/section-heading';
import { CTABanner } from '@/components/shared/cta-banner';

export default function CalculatorPage() {
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [qty, setQty] = useState('1');

  const L = Number(length) || 0;
  const W = Number(width) || 0;
  const H = Number(height) || 0;
  const kg = Number(weight) || 0;
  const n = Math.max(1, Number(qty) || 1);

  const totalCbm = (L * W * H * n) / 1_000_000;
  const volumetric = (L * W * H * n) / 6000;
  const chargeable = Math.max(kg * n, volumetric);

  return (
    <>
      <PageHeader
        title="Freight calculator"
        description="Work out CBM, volumetric weight and chargeable weight instantly — the numbers that drive your quote."
        crumbs={[{ title: 'Tools', href: '/tools/calculator' }, { title: 'Calculator' }]}
      />

      <section className="py-14">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div className="rounded-xl border bg-card p-6 shadow-sm sm:p-8">
            <h2 className="flex items-center gap-2 font-heading text-xl font-semibold">
              <CalcIcon className="h-5 w-5 text-brand-orange" aria-hidden />
              Package dimensions
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Enter the size of one package and the total quantity.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="len">Length (cm)</Label>
                <Input id="len" type="number" min="0" value={length} onChange={(e) => setLength(e.target.value)} className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="wid">Width (cm)</Label>
                <Input id="wid" type="number" min="0" value={width} onChange={(e) => setWidth(e.target.value)} className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="hei">Height (cm)</Label>
                <Input id="hei" type="number" min="0" value={height} onChange={(e) => setHeight(e.target.value)} className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="wt">Actual weight per package (kg)</Label>
                <Input id="wt" type="number" min="0" value={weight} onChange={(e) => setWeight(e.target.value)} className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="qty">Quantity (packages)</Label>
                <Input id="qty" type="number" min="1" value={qty} onChange={(e) => setQty(e.target.value)} className="mt-1.5" />
              </div>
            </div>
            <Button
              variant="outline"
              className="mt-6"
              onClick={() => {
                setLength('');
                setWidth('');
                setHeight('');
                setWeight('');
                setQty('1');
              }}
            >
              Reset
            </Button>
          </div>

          <div>
            <SectionHeading align="left" title="Results" description="Updated instantly as you type." />
            <div className="mt-6 space-y-4">
              <div className="rounded-xl border bg-card p-6">
                <p className="text-sm text-muted-foreground">Total volume (CBM)</p>
                <p className="mt-1 font-heading text-3xl font-bold text-brand-sky-600 dark:text-brand-sky-300">
                  {totalCbm.toFixed(2)} m&sup3;
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Used to price LCL sea freight space.
                </p>
              </div>
              <div className="rounded-xl border bg-card p-6">
                <p className="text-sm text-muted-foreground">Volumetric weight</p>
                <p className="mt-1 font-heading text-3xl font-bold text-navy dark:text-slate-100">
                  {volumetric.toFixed(1)} kg
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  L x W x H (cm) x qty / 6,000 — the airline formula.
                </p>
              </div>
              <div className="rounded-xl border border-brand-orange/40 bg-brand-orange/5 p-6">
                <p className="text-sm text-muted-foreground">Chargeable weight (air)</p>
                <p className="mt-1 font-heading text-3xl font-bold text-brand-orange">
                  {chargeable.toFixed(1)} kg
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  The greater of actual and volumetric weight — this is what you pay for.
                </p>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Rule of thumb: if chargeable weight is much higher than actual weight, your cargo
                is light and bulky — LCL sea freight is often cheaper. If CBM is small but weight
                is high, compare both modes before booking.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
