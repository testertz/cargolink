import type { Metadata } from 'next';
import { DashboardSidebar } from '@/components/layout/dashboard-sidebar';

export const metadata: Metadata = {
  title: 'Dashboard',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-muted/40">
      <div className="flex flex-col lg:flex-row">
        <DashboardSidebar />
        <div className="min-w-0 flex-1 p-5 sm:p-8">{children}</div>
      </div>
    </div>
  );
}
