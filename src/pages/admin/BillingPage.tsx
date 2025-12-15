import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockBills } from '@/data/mockData';
import { Bill } from '@/types';
import { Search, Eye, DollarSign } from 'lucide-react';

const BillingPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [bills] = useState<Bill[]>(mockBills);

  const filteredBills = bills.filter((b) =>
    b.patientName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalRevenue = bills.reduce((sum, b) => sum + b.amount, 0);
  const paidAmount = bills
    .filter((b) => b.status === 'PAID')
    .reduce((sum, b) => sum + b.amount, 0);
  const pendingAmount = bills
    .filter((b) => b.status === 'PENDING')
    .reduce((sum, b) => sum + b.amount, 0);

  const columns = [
    { key: 'id', header: 'Bill ID' },
    { key: 'patientName', header: 'Patient' },
    {
      key: 'amount',
      header: 'Amount',
      render: (item: Bill) => (
        <span className="font-semibold">${item.amount.toLocaleString()}</span>
      ),
    },
    {
      key: 'items',
      header: 'Items',
      render: (item: Bill) => <span>{item.items.length} item(s)</span>,
    },
    { key: 'createdAt', header: 'Date' },
    {
      key: 'status',
      header: 'Status',
      render: (item: Bill) => <StatusBadge status={item.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: () => (
        <Button variant="ghost" size="sm">
          <Eye className="h-4 w-4" />
        </Button>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <PageHeader
        title="Billing Records"
        description="View and manage all billing records"
      />

      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Revenue</p>
              <p className="text-2xl font-bold">${totalRevenue.toLocaleString()}</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <DollarSign className="h-6 w-6 text-primary" />
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-success/20 bg-success/5 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Paid</p>
              <p className="text-2xl font-bold text-success">${paidAmount.toLocaleString()}</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
              <DollarSign className="h-6 w-6 text-success" />
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-warning/20 bg-warning/5 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="text-2xl font-bold text-warning">${pendingAmount.toLocaleString()}</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10">
              <DollarSign className="h-6 w-6 text-warning" />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search bills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <DataTable columns={columns} data={filteredBills} emptyMessage="No bills found" />
      </div>
    </DashboardLayout>
  );
};

export default BillingPage;
