'use client';

import { toast } from 'sonner';
import { Download, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const downloads = [
  { name: 'CargoLink Company Profile 2026', size: 'PDF · 2.4 MB' },
  { name: 'Air Freight Dangerous Goods Checklist', size: 'PDF · 380 KB' },
  { name: 'Tanzania Import Document Checklist', size: 'PDF · 420 KB' },
  { name: 'Container Dimensions Reference Sheet', size: 'PDF · 310 KB' },
  { name: 'Incoterms 2020 Quick Guide', size: 'PDF · 550 KB' },
];

export function DownloadsTab() {
  return (
    <div className="max-w-3xl space-y-3">
      {downloads.map((d) => (
        <div
          key={d.name}
          className="flex items-center justify-between gap-4 rounded-xl border bg-card p-4"
        >
          <div className="flex items-center gap-3">
            <FileText className="h-8 w-8 shrink-0 text-brand-orange" aria-hidden />
            <div>
              <p className="font-medium">{d.name}</p>
              <p className="text-xs text-muted-foreground">{d.size}</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.success('Demo: download would start here.')}
          >
            <Download className="mr-1.5 h-4 w-4" aria-hidden />
            Download
          </Button>
        </div>
      ))}
    </div>
  );
}
