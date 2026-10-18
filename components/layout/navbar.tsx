'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, Package, Phone, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { nav, site } from '@/lib/site';

const links = [
  { title: 'Home', href: '/' },
  { title: 'About', href: '/about' },
  { title: 'Network', href: '/network' },
  { title: 'Resources', href: '/resources' },
  { title: 'Blog', href: '/blog' },
  { title: 'Contact', href: '/contact' },
];

const topLinks = [
  { title: 'Track Shipment', href: '/track' },
  { title: 'Freight Calculator', href: '/tools/calculator' },
  { title: 'Careers', href: '/careers' },
];

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Announcement bar */}
      <div className="bg-navy-800 text-slate-200">
        <div className="container-page flex h-9 items-center justify-between gap-4 text-xs">
          <p className="flex items-center gap-2">
            <span className="hidden h-1.5 w-1.5 rounded-full bg-success sm:inline-block" aria-hidden />
            <span className="font-medium text-white">Now accepting year-end holiday bookings</span>
            <span className="hidden text-slate-400 sm:inline">— reserve space early on China &amp; Dubai lanes.</span>
          </p>
          <div className="hidden items-center gap-4 md:flex">
            {topLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'transition-colors hover:text-brand-orange',
                  isActive(pathname, l.href) && 'text-brand-orange'
                )}
              >
                {l.title}
              </Link>
            ))}
            <a
              href={site.phoneHref}
              className="flex items-center gap-1.5 text-slate-200 transition-colors hover:text-brand-orange"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden />
              {site.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          'border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 transition-shadow',
          scrolled && 'shadow-sm'
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2" aria-label={`${site.name} home`}>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-white">
              <Package className="h-5 w-5" aria-hidden />
            </span>
            <span className="font-heading text-xl font-bold tracking-tight">
              Cargo<span className="text-brand-orange">Link</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={cn(
                    'flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground',
                    isActive(pathname, '/services') && 'text-brand-orange'
                  )}
                >
                  Services
                  <ChevronDown className="h-4 w-4 opacity-70" aria-hidden />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-72">
                <DropdownMenuItem asChild>
                  <Link href="/services" className="flex flex-col gap-0.5 py-2">
                    <span className="text-sm font-semibold">All Services</span>
                    <span className="text-xs text-muted-foreground">
                      Air, sea, customs, warehousing &amp; door-to-door.
                    </span>
                  </Link>
                </DropdownMenuItem>
                {nav.services.map((s) => (
                  <DropdownMenuItem asChild key={s.href}>
                    <Link href={s.href} className="flex flex-col gap-0.5 py-2">
                      <span className="text-sm font-medium">{s.title}</span>
                      <span className="text-xs text-muted-foreground">{s.description}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {links.slice(1).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'relative rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground',
                  isActive(pathname, l.href) && 'text-brand-orange'
                )}
              >
                {l.title}
                {isActive(pathname, l.href) && (
                  <span
                    className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-brand-orange"
                    aria-hidden
                  />
                )}
              </Link>
            ))}
            <Link
              href="/track"
              className={cn(
                'relative rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground',
                isActive(pathname, '/track') && 'text-brand-orange'
              )}
            >
              Track
              {isActive(pathname, '/track') && (
                <span
                  className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-brand-orange"
                  aria-hidden
                />
              )}
            </Link>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Button asChild variant="ghost" size="sm">
              <Link href="/login">Sign in</Link>
            </Button>
            <Button asChild size="sm" className="bg-brand-orange text-white hover:bg-brand-orange-500">
              <Link href="/quote">Get a Quote</Link>
            </Button>
          </div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" aria-label="Open menu">
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] overflow-y-auto">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile navigation">
                <p className="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Services
                </p>
                <Link
                  href="/services"
                  className={cn(
                    'rounded-md px-2 py-2 text-sm font-medium hover:bg-accent',
                    pathname === '/services' && 'bg-accent text-brand-orange'
                  )}
                >
                  All Services
                </Link>
                {nav.services.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    className={cn(
                      'rounded-md px-2 py-2 text-sm font-medium hover:bg-accent',
                      isActive(pathname, s.href) && 'bg-accent text-brand-orange'
                    )}
                  >
                    {s.title}
                  </Link>
                ))}
                <p className="px-2 pb-1 pt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Company
                </p>
                {[...links.slice(1), ...topLinks].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={cn(
                      'rounded-md px-2 py-2 text-sm font-medium hover:bg-accent',
                      isActive(pathname, l.href) && 'bg-accent text-brand-orange'
                    )}
                  >
                    {l.title}
                  </Link>
                ))}
                <div className="mt-4 flex flex-col gap-2 border-t pt-4">
                  <Button asChild variant="outline">
                    <Link href="/login">Sign in</Link>
                  </Button>
                  <Button asChild className="bg-brand-orange text-white hover:bg-brand-orange-500">
                    <Link href="/quote">Get a Quote</Link>
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
