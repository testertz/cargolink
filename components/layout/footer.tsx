'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calculator,
  Clock,
  Facebook,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Package,
  Phone,
  Search,
  Twitter,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { nav, site } from '@/lib/site';

const quickTools = [
  { title: 'Track Shipment', href: '/track', icon: Search },
  { title: 'Freight Calculator', href: '/tools/calculator', icon: Calculator },
  { title: 'Get a Quote', href: '/quote', icon: ArrowRight },
  { title: 'Client Sign in', href: '/login', icon: Package },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  function onSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) {
      toast.error('Please enter your email address.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setEmail('');
      toast.success('Thanks for subscribing! Trade lane updates will arrive in your inbox.');
    }, 600);
  }

  return (
    <footer className="border-t bg-navy-900 text-slate-200">
      {/* Quick tools strip */}
      <div className="border-b border-white/10">
        <div className="container-page grid gap-3 py-5 sm:grid-cols-2 lg:grid-cols-4">
          {quickTools.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group flex items-center justify-between gap-3 rounded-lg bg-white/5 px-4 py-3 text-sm font-medium transition-colors hover:bg-white/10"
            >
              <span className="flex items-center gap-2.5">
                <t.icon className="h-4 w-4 text-brand-orange" aria-hidden />
                {t.title}
              </span>
              <ArrowRight
                className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-brand-orange"
                aria-hidden
              />
            </Link>
          ))}
        </div>
      </div>

      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-orange text-white">
              <Package className="h-5 w-5" aria-hidden />
            </span>
            <span className="font-heading text-xl font-bold text-white">
              Cargo<span className="text-brand-orange">Link</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            {site.tagline}. Air and sea freight, customs clearance and warehousing from Dar es
            Salaam to the world since {site.founded}.
          </p>
          <div className="mt-4 flex gap-3">
            <a href={site.socials.facebook} aria-label="Facebook" className="text-slate-300 hover:text-brand-orange">
              <Facebook className="h-5 w-5" />
            </a>
            <a href={site.socials.linkedin} aria-label="LinkedIn" className="text-slate-300 hover:text-brand-orange">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href={site.socials.twitter} aria-label="Twitter" className="text-slate-300 hover:text-brand-orange">
              <Twitter className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Services
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.services.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="text-slate-300 transition-colors hover:text-brand-orange">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Company
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { title: 'About Us', href: '/about' },
              { title: 'Global Network', href: '/network' },
              { title: 'Blog', href: '/blog' },
              { title: 'Careers', href: '/careers' },
              { title: 'Track Shipment', href: '/track' },
              { title: 'Get a Quote', href: '/quote' },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-slate-300 transition-colors hover:text-brand-orange">
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Contact &amp; Hours
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" aria-hidden />
              <span>{site.address}</span>
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" aria-hidden />
              <a href={site.phoneHref} className="hover:text-brand-orange">{site.phone}</a>
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" aria-hidden />
              <a href={`mailto:${site.email}`} className="hover:text-brand-orange">{site.email}</a>
            </li>
            <li className="flex gap-2 pt-1">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" aria-hidden />
              <span className="flex flex-col gap-0.5">
                {site.hours.map((h) => (
                  <span key={h.days} className="flex justify-between gap-4">
                    <span className="text-slate-400">{h.days}</span>
                    <span className={h.time === 'Closed' ? 'text-slate-500' : 'font-medium text-white'}>
                      {h.time}
                    </span>
                  </span>
                ))}
              </span>
            </li>
          </ul>

          {/* Newsletter */}
          <div className="mt-5 rounded-lg border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-medium text-white">Trade lane alerts</p>
            <p className="mt-1 text-xs text-slate-300">
              Get rate changes and sailing schedules in your inbox.
            </p>
            <form onSubmit={onSubscribe} className="mt-3 flex gap-2">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                aria-label="Email address"
                className="h-9 border-white/15 bg-white/10 text-white placeholder:text-slate-400 focus-visible:border-brand-orange focus-visible:ring-brand-orange/40"
              />
              <Button
                type="submit"
                disabled={loading}
                size="sm"
                className="h-9 shrink-0 bg-brand-orange text-white hover:bg-brand-orange-500"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : 'Subscribe'}
              </Button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-brand-orange">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-brand-orange">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
