'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ExternalLink, LayoutDashboard, FileText, FileStack, Menu, Package, Receipt, Settings, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const items = [
  { title: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { title: 'Shipments', href: '/dashboard/shipments', icon: Package },
  { title: 'Quotes', href: '/dashboard/quotes', icon: FileText },
  { title: 'Invoices', href: '/dashboard/invoices', icon: Receipt },
  { title: 'Documents', href: '/dashboard/documents', icon: FileStack },
  { title: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function DashboardSidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const nav = (
    <nav className="flex flex-1 flex-col gap-1" aria-label="Dashboard navigation">
      {items.map((item) => {
        const active = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
              active
                ? 'bg-brand-orange text-white'
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            )}
            aria-current={active ? 'page' : undefined}
          >
            <item.icon className="h-4 w-4 shrink-0" aria-hidden />
            {item.title}
          </Link>
        );
      })}
      <Link
        href="/"
        className="mt-auto flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent"
      >
        <ExternalLink className="h-4 w-4" aria-hidden />
        Back to website
      </Link>
    </nav>
  );

  return (
    <>
      {/* Mobile toggle */}
      <div className="border-b bg-background p-4 lg:hidden">
        <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
          <Menu className="mr-2 h-4 w-4" aria-hidden />
          Dashboard menu
        </Button>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} aria-hidden />
          <aside className="relative z-10 flex h-full w-72 flex-col bg-background p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-heading font-bold">Dashboard</span>
              <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close menu">
                <X className="h-5 w-5" aria-hidden />
              </Button>
            </div>
            {nav}
          </aside>
        </div>
      )}
      {/* Desktop sidebar */}
      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-60 shrink-0 border-r bg-card/50 p-4 lg:block">
        {nav}
      </aside>
    </>
  );
}
