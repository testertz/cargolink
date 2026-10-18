'use client';

import { useState } from 'react';
import Link from 'next/link';
import { z } from 'zod';
import { toast } from 'sonner';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Loader2,
  Package,
  Plane,
  Ship,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Progress } from '@/components/ui/progress';
import {
  quoteStep1Schema,
  quoteStep2Schema,
  quoteStep3Schema,
  quoteStep4Schema,
} from '@/lib/schemas';
import { QuotePayload, ShippingMode, SeaMode } from '@/types';
import { cn } from '@/lib/utils';

const steps = ['Mode & Cargo', 'Route & Dates', 'Cargo Details', 'Contact & Review'];
const incoterms = ['EXW', 'FOB', 'CIF', 'DDP', 'FCA', 'Other'];
const cargoTypes = [
  'General merchandise',
  'Electronics',
  'Machinery & parts',
  'Perishables',
  'Dangerous goods',
  'Personal effects',
  'Textiles & apparel',
  'Other',
];
const handlingOptions = ['Dangerous goods', 'Fragile', 'Perishable / cold chain'];

export function QuoteStepper() {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [data, setData] = useState<QuotePayload>({
    mode: 'sea',
    seaMode: undefined,
    cargoType: '',
    origin: '',
    destination: '',
    pickupDate: '',
    incoterm: '',
    weight: 0,
    length: 0,
    width: 0,
    height: 0,
    quantity: 1,
    value: '',
    specialHandling: [],
    name: '',
    email: '',
    phone: '',
    company: '',
    notes: '',
  });

  function set<K extends keyof QuotePayload>(key: K, val: QuotePayload[K]) {
    setData((d) => ({ ...d, [key]: val }));
    setErrors((e) => {
      const next = { ...e };
      delete next[key as string];
      return next;
    });
  }

  function validateCurrent(): boolean {
    let ok = true;
    const errs: Record<string, string> = {};
    try {
      if (step === 0) {
        quoteStep1Schema.parse({ mode: data.mode, seaMode: data.seaMode, cargoType: data.cargoType });
      } else if (step === 1) {
        quoteStep2Schema.parse({
          origin: data.origin,
          destination: data.destination,
          pickupDate: data.pickupDate,
          incoterm: data.incoterm,
        });
      } else if (step === 2) {
        quoteStep3Schema.parse({
          weight: data.weight,
          length: data.length,
          width: data.width,
          height: data.height,
          quantity: data.quantity,
          value: data.value,
          specialHandling: data.specialHandling,
        });
      }
    } catch (err) {
      ok = false;
      if (err instanceof z.ZodError) {
        for (const issue of err.issues) {
          errs[issue.path[0] as string] = issue.message;
        }
      }
    }
    setErrors(errs);
    return ok;
  }

  function next() {
    if (!validateCurrent()) {
      toast.error('Please fix the highlighted fields.');
      return;
    }
    setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  async function submit() {
    if (!validateCurrent()) {
      toast.error('Please fix the highlighted fields.');
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1400));
    const ref = `CRG-Q${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmitting(false);
    setReference(ref);
    toast.success('Quote request received!');
  }

  if (reference) {
    return (
      <div className="mx-auto max-w-xl rounded-xl border bg-card p-10 text-center shadow-sm">
        <CheckCircle2 className="mx-auto h-14 w-14 text-success" aria-hidden />
        <h2 className="mt-4 font-heading text-2xl font-bold">Quote request received</h2>
        <p className="mt-2 text-muted-foreground">
          Thank you, {data.name.split(' ')[0]}. Our team will send your tailored quote to{' '}
          <span className="font-medium text-foreground">{data.email}</span> within 4 working
          hours.
        </p>
        <div className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-lg bg-muted px-4 py-3">
          <span className="text-sm text-muted-foreground">Reference:</span>
          <span className="font-mono font-semibold">{reference}</span>
          <button
            type="button"
            aria-label="Copy reference number"
            className="text-muted-foreground hover:text-foreground"
            onClick={() => {
              navigator.clipboard?.writeText(reference);
              toast.success('Reference copied');
            }}
          >
            <ClipboardCopy className="h-4 w-4" aria-hidden />
          </button>
        </div>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild className="bg-brand-orange text-white hover:bg-brand-orange-500">
            <Link href="/track">Track a shipment</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((label, i) => (
            <div key={label} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                <span
                  className={cn(
                    'flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-semibold',
                    i < step
                      ? 'border-success bg-success text-white'
                      : i === step
                        ? 'border-brand-orange bg-brand-orange text-white'
                        : 'border-border bg-background text-muted-foreground'
                  )}
                >
                  {i < step ? <Check className="h-4 w-4" aria-hidden /> : i + 1}
                </span>
                <span
                  className={cn(
                    'hidden text-xs font-medium sm:block',
                    i === step ? 'text-foreground' : 'text-muted-foreground'
                  )}
                >
                  {label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={cn(
                    'mx-2 h-0.5 flex-1 rounded',
                    i < step ? 'bg-success' : 'bg-border'
                  )}
                />
              )}
            </div>
          ))}
        </div>
        <Progress value={((step + 1) / steps.length) * 100} className="mt-4 h-1.5" />
      </div>

      <div className="rounded-xl border bg-card p-6 shadow-sm sm:p-8">
        {step === 0 && (
          <div className="space-y-6">
            <h2 className="font-heading text-xl font-semibold">How are you shipping?</h2>
            <RadioGroup
              value={data.mode}
              onValueChange={(v) => set('mode', v as ShippingMode)}
              className="grid gap-4 sm:grid-cols-2"
            >
              {[
                { value: 'air', label: 'Air Freight', icon: Plane, hint: 'Fast: days not weeks' },
                { value: 'sea', label: 'Sea Freight', icon: Ship, hint: 'Economical: FCL or LCL' },
              ].map((opt) => (
                <Label key={opt.value} htmlFor={`mode-${opt.value}`}>
                  <div
                    className={cn(
                      'flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors',
                      data.mode === opt.value
                        ? 'border-brand-orange bg-brand-orange/5'
                        : 'hover:bg-muted/60'
                    )}
                  >
                    <RadioGroupItem value={opt.value} id={`mode-${opt.value}`} className="mt-1" />
                    <div>
                      <div className="flex items-center gap-2 font-medium">
                        <opt.icon className="h-4 w-4 text-brand-orange" aria-hidden />
                        {opt.label}
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">{opt.hint}</p>
                    </div>
                  </div>
                </Label>
              ))}
            </RadioGroup>

            {data.mode === 'sea' && (
              <div>
                <Label htmlFor="seaMode">Sea freight type</Label>
                <Select
                  value={data.seaMode ?? ''}
                  onValueChange={(v) => set('seaMode', v as SeaMode)}
                >
                  <SelectTrigger id="seaMode" className="mt-1.5">
                    <SelectValue placeholder="Choose FCL or LCL" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="FCL">FCL — Full Container Load</SelectItem>
                    <SelectItem value="LCL">LCL — Less than Container Load</SelectItem>
                  </SelectContent>
                </Select>
                {errors.seaMode && <p className="mt-1 text-sm text-destructive">{errors.seaMode}</p>}
              </div>
            )}

            <div>
              <Label htmlFor="cargoType">Type of cargo</Label>
              <Select value={data.cargoType} onValueChange={(v) => set('cargoType', v)}>
                <SelectTrigger id="cargoType" className="mt-1.5">
                  <SelectValue placeholder="Select cargo type" />
                </SelectTrigger>
                <SelectContent>
                  {cargoTypes.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.cargoType && <p className="mt-1 text-sm text-destructive">{errors.cargoType}</p>}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <h2 className="font-heading text-xl font-semibold">Route &amp; schedule</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="origin">Origin (city, country)</Label>
                <Input
                  id="origin"
                  value={data.origin}
                  onChange={(e) => set('origin', e.target.value)}
                  placeholder="e.g. Guangzhou, China"
                  className="mt-1.5"
                />
                {errors.origin && <p className="mt-1 text-sm text-destructive">{errors.origin}</p>}
              </div>
              <div>
                <Label htmlFor="destination">Destination (city, country)</Label>
                <Input
                  id="destination"
                  value={data.destination}
                  onChange={(e) => set('destination', e.target.value)}
                  placeholder="e.g. Dar es Salaam, Tanzania"
                  className="mt-1.5"
                />
                {errors.destination && (
                  <p className="mt-1 text-sm text-destructive">{errors.destination}</p>
                )}
              </div>
              <div>
                <Label htmlFor="pickupDate">Preferred pickup date</Label>
                <Input
                  id="pickupDate"
                  type="date"
                  value={data.pickupDate}
                  onChange={(e) => set('pickupDate', e.target.value)}
                  className="mt-1.5"
                />
                {errors.pickupDate && (
                  <p className="mt-1 text-sm text-destructive">{errors.pickupDate}</p>
                )}
              </div>
              <div>
                <Label htmlFor="incoterm">Incoterm</Label>
                <Select value={data.incoterm} onValueChange={(v) => set('incoterm', v)}>
                  <SelectTrigger id="incoterm" className="mt-1.5">
                    <SelectValue placeholder="Select Incoterm" />
                  </SelectTrigger>
                  <SelectContent>
                    {incoterms.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.incoterm && <p className="mt-1 text-sm text-destructive">{errors.incoterm}</p>}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="font-heading text-xl font-semibold">Cargo details</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="weight">Total weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  min="0"
                  value={data.weight || ''}
                  onChange={(e) => set('weight', Number(e.target.value))}
                  className="mt-1.5"
                />
                {errors.weight && <p className="mt-1 text-sm text-destructive">{errors.weight}</p>}
              </div>
              <div>
                <Label htmlFor="quantity">Number of packages</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  value={data.quantity || ''}
                  onChange={(e) => set('quantity', Number(e.target.value))}
                  className="mt-1.5"
                />
                {errors.quantity && <p className="mt-1 text-sm text-destructive">{errors.quantity}</p>}
              </div>
              <div>
                <Label htmlFor="length">Length (cm)</Label>
                <Input
                  id="length"
                  type="number"
                  min="0"
                  value={data.length || ''}
                  onChange={(e) => set('length', Number(e.target.value))}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="width">Width (cm)</Label>
                <Input
                  id="width"
                  type="number"
                  min="0"
                  value={data.width || ''}
                  onChange={(e) => set('width', Number(e.target.value))}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  min="0"
                  value={data.height || ''}
                  onChange={(e) => set('height', Number(e.target.value))}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="value">Declared value (USD)</Label>
                <Input
                  id="value"
                  value={data.value}
                  onChange={(e) => set('value', e.target.value)}
                  placeholder="e.g. 12,500"
                  className="mt-1.5"
                />
                {errors.value && <p className="mt-1 text-sm text-destructive">{errors.value}</p>}
              </div>
            </div>
            <div>
              <Label>Special handling</Label>
              <div className="mt-2 flex flex-wrap gap-4">
                {handlingOptions.map((h) => (
                  <div key={h} className="flex items-center gap-2">
                    <Checkbox
                      id={`h-${h}`}
                      checked={data.specialHandling.includes(h)}
                      onCheckedChange={(checked) => {
                        set(
                          'specialHandling',
                          checked
                            ? [...data.specialHandling, h]
                            : data.specialHandling.filter((x) => x !== h)
                        );
                      }}
                    />
                    <Label htmlFor={`h-${h}`} className="font-normal">{h}</Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="font-heading text-xl font-semibold">Your details</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Full name *</Label>
                <Input
                  id="name"
                  value={data.name}
                  onChange={(e) => set('name', e.target.value)}
                  className="mt-1.5"
                />
                {errors.name && <p className="mt-1 text-sm text-destructive">{errors.name}</p>}
              </div>
              <div>
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  value={data.company}
                  onChange={(e) => set('company', e.target.value)}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={data.email}
                  onChange={(e) => set('email', e.target.value)}
                  className="mt-1.5"
                />
                {errors.email && <p className="mt-1 text-sm text-destructive">{errors.email}</p>}
              </div>
              <div>
                <Label htmlFor="phone">Phone / WhatsApp *</Label>
                <Input
                  id="phone"
                  value={data.phone}
                  onChange={(e) => set('phone', e.target.value)}
                  className="mt-1.5"
                />
                {errors.phone && <p className="mt-1 text-sm text-destructive">{errors.phone}</p>}
              </div>
            </div>
            <div>
              <Label htmlFor="notes">Notes for our team</Label>
              <Textarea
                id="notes"
                value={data.notes}
                onChange={(e) => set('notes', e.target.value)}
                className="mt-1.5"
              />
            </div>

            <div className="rounded-lg bg-muted/70 p-5">
              <h3 className="flex items-center gap-2 font-heading text-base font-semibold">
                <Package className="h-4 w-4 text-brand-orange" aria-hidden />
                Review your request
              </h3>
              <dl className="mt-3 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Mode</dt>
                  <dd className="font-medium">
                    {data.mode === 'air' ? 'Air' : `Sea ${data.seaMode ?? ''}`}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Cargo</dt>
                  <dd className="font-medium">{data.cargoType || '—'}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Route</dt>
                  <dd className="font-medium">
                    {data.origin || '—'} &rarr; {data.destination || '—'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Weight</dt>
                  <dd className="font-medium">{data.weight ? `${data.weight} kg` : '—'}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Packages</dt>
                  <dd className="font-medium">{data.quantity}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Incoterm</dt>
                  <dd className="font-medium">{data.incoterm || '—'}</dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between border-t pt-6">
          <Button
            variant="outline"
            onClick={() => setStep((s) => Math.max(s - 1, 0))}
            disabled={step === 0 || submitting}
          >
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden />
            Back
          </Button>
          {step < steps.length - 1 ? (
            <Button onClick={next} className="bg-navy text-white hover:bg-navy-600">
              Continue
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </Button>
          ) : (
            <Button
              onClick={submit}
              disabled={submitting}
              className="bg-brand-orange text-white hover:bg-brand-orange-500"
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
                  Submitting...
                </>
              ) : (
                'Submit Quote Request'
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
