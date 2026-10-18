import { PageHeader } from '@/components/shared/page-header';
import { ShipmentTable } from '@/components/sections/shipment-table';

export const metadata = {
  title: 'Shipments',
};

export default function DashboardShipmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Shipments</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          All your shipments, from booking to delivery.
        </p>
      </div>
      <ShipmentTable />
    </div>
  );
}
