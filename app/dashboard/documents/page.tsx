'use client';

import { useState } from 'react';

import { toast } from 'sonner';
import { Download, FileText, FileSpreadsheet, ImageIcon, UploadCloud } from 'lucide-react';
import { Button } from '@/components/ui/button';

const files = [
  { name: 'CRG123456 - Commercial Invoice.pdf', size: '1.2 MB', date: '2026-09-18', kind: 'invoice' },
  { name: 'CRG123456 - Packing List.xlsx', size: '340 KB', date: '2026-09-18', kind: 'sheet' },
  { name: 'CRG456789 - Bill of Lading.pdf', size: '890 KB', date: '2026-10-05', kind: 'invoice' },
  { name: 'CRG234567 - AWB.pdf', size: '410 KB', date: '2026-10-02', kind: 'invoice' },
  { name: 'CRG678901 - Phytosanitary Cert.pdf', size: '220 KB', date: '2026-10-07', kind: 'image' },
];

function FileIcon({ kind }: { kind: string }) {
  if (kind === 'sheet') return <FileSpreadsheet className="h-8 w-8 text-success" aria-hidden />;
  if (kind === 'image') return <ImageIcon className="h-8 w-8 text-brand-sky-600" aria-hidden />;
  return <FileText className="h-8 w-8 text-brand-orange" aria-hidden />;
}

export default function DashboardDocumentsPage() {
  const [dragOver, setDragOver] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Documents</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Invoices, packing lists, certificates and shipping documents shared by your account team.
        </p>
      </div>

      {/* Upload dropzone (UI only) */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload documents"
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          toast.success('Upload received (demo — no files are stored)');
        }}
        onClick={() => toast.success('File picker opens here (demo)')}
        onKeyDown={(e) => e.key === 'Enter' && toast.success('File picker opens here (demo)')}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 text-center transition-colors ${
          dragOver ? 'border-brand-orange bg-brand-orange/5' : 'border-border hover:border-brand-orange/60'
        }`}
      >
        <UploadCloud className="h-10 w-10 text-brand-orange" aria-hidden />
        <p className="mt-3 font-medium">Drag &amp; drop files here, or click to browse</p>
        <p className="mt-1 text-sm text-muted-foreground">PDF, JPG, PNG or XLSX up to 10 MB each</p>
      </div>

      {/* File list */}
      <div className="space-y-3">
        {files.map((f) => (
          <div
            key={f.name}
            className="flex items-center justify-between gap-4 rounded-xl border bg-card p-4"
          >
            <div className="flex min-w-0 items-center gap-3">
              <FileIcon kind={f.kind} />
              <div className="min-w-0">
                <p className="truncate font-medium">{f.name}</p>
                <p className="text-xs text-muted-foreground">
                  {f.size} &middot; Uploaded {f.date}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast.success(`Downloading ${f.name} (demo)`)}
            >
              <Download className="mr-1.5 h-4 w-4" aria-hidden />
              Download
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
