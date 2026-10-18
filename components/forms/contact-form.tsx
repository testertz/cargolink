'use client';

import { useState } from 'react';
import { z } from 'zod';
import { toast } from 'sonner';
import { Loader2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { contactSchema } from '@/lib/schemas';

const subjects = ['Request a quote', 'Track a shipment', 'Customs question', 'Warehousing', 'Partnership', 'Other'];

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  function set<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => {
      const next = { ...e };
      delete next[k];
      return next;
    });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const errs: Record<string, string> = {};
      for (const issue of result.error.issues) {
        errs[issue.path[0] as string] = issue.message;
      }
      setErrors(errs);
      toast.error('Please fix the highlighted fields.');
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    toast.success('Message sent! We will reply within one working day.');
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-xl border bg-card p-6 shadow-sm sm:p-8">
      <h2 className="font-heading text-xl font-semibold">Send us a message</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="c-name">Full name *</Label>
          <Input id="c-name" value={form.name} onChange={(e) => set('name', e.target.value)} className="mt-1.5" />
          {errors.name && <p className="mt-1 text-sm text-destructive">{errors.name}</p>}
        </div>
        <div>
          <Label htmlFor="c-email">Email *</Label>
          <Input id="c-email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} className="mt-1.5" />
          {errors.email && <p className="mt-1 text-sm text-destructive">{errors.email}</p>}
        </div>
        <div>
          <Label htmlFor="c-phone">Phone / WhatsApp *</Label>
          <Input id="c-phone" value={form.phone} onChange={(e) => set('phone', e.target.value)} className="mt-1.5" />
          {errors.phone && <p className="mt-1 text-sm text-destructive">{errors.phone}</p>}
        </div>
        <div>
          <Label htmlFor="c-subject">Subject *</Label>
          <Select value={form.subject} onValueChange={(v) => set('subject', v)}>
            <SelectTrigger id="c-subject" className="mt-1.5">
              <SelectValue placeholder="Choose a subject" />
            </SelectTrigger>
            <SelectContent>
              {subjects.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.subject && <p className="mt-1 text-sm text-destructive">{errors.subject}</p>}
        </div>
      </div>
      <div className="mt-5">
        <Label htmlFor="c-message">Message *</Label>
        <Textarea id="c-message" rows={5} value={form.message} onChange={(e) => set('message', e.target.value)} className="mt-1.5" />
        {errors.message && <p className="mt-1 text-sm text-destructive">{errors.message}</p>}
      </div>
      <Button
        type="submit"
        disabled={submitting}
        className="mt-6 bg-brand-orange text-white hover:bg-brand-orange-500"
      >
        {submitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
            Sending...
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" aria-hidden />
            Send Message
          </>
        )}
      </Button>
    </form>
  );
}
