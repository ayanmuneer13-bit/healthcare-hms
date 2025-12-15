import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import StatusBadge from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { mockBills } from '@/data/mockData';
import { Bill } from '@/types';
import { Eye, CreditCard, Receipt } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const MyBillsPage: React.FC = () => {
  const { toast } = useToast();
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [bills, setBills] = useState<Bill[]>(
    mockBills.filter((b) => b.patientId === 'p1')
  );

  const handlePay = (billId: string) => {
    setBills(
      bills.map((b) =>
        b.id === billId
          ? { ...b, status: 'PAID', paidAt: new Date().toISOString().split('T')[0] }
          : b
      )
    );
    setSelectedBill(null);
    toast({
      title: 'Payment successful',
      description: 'Your bill has been paid successfully.',
    });
  };

  const totalPending = bills
    .filter((b) => b.status === 'PENDING')
    .reduce((sum, b) => sum + b.amount, 0);

  return (
    <DashboardLayout>
      <PageHeader
        title="My Bills"
        description="View and pay your medical bills"
      />

      {/* Summary */}
      {totalPending > 0 && (
        <div className="mb-6 rounded-xl border border-warning/20 bg-warning/5 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Amount Due</p>
              <p className="text-3xl font-bold text-warning">${totalPending}</p>
            </div>
            <Receipt className="h-12 w-12 text-warning/50" />
          </div>
        </div>
      )}

      {/* Bills Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {bills.map((bill) => (
          <div
            key={bill.id}
            className={`rounded-xl border p-6 shadow-card transition-all hover:shadow-card-hover ${
              bill.status === 'PENDING'
                ? 'border-warning/20 bg-card'
                : 'border-success/20 bg-success/5'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground">Bill #{bill.id}</p>
                <p className="text-2xl font-bold">${bill.amount}</p>
              </div>
              <StatusBadge status={bill.status} />
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Date</span>
                <span>{bill.createdAt}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Items</span>
                <span>{bill.items.length} item(s)</span>
              </div>
              {bill.paidAt && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Paid on</span>
                  <span className="text-success">{bill.paidAt}</span>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => setSelectedBill(bill)}
              >
                <Eye className="mr-2 h-4 w-4" />
                View
              </Button>
              {bill.status === 'PENDING' && (
                <Button size="sm" className="flex-1" onClick={() => handlePay(bill.id)}>
                  <CreditCard className="mr-2 h-4 w-4" />
                  Pay Now
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      {bills.length === 0 && (
        <div className="text-center py-12">
          <Receipt className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No bills found</p>
        </div>
      )}

      {/* Bill Details Dialog */}
      <Dialog open={!!selectedBill} onOpenChange={() => setSelectedBill(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Bill Details</DialogTitle>
          </DialogHeader>
          {selectedBill && (
            <div className="space-y-6 mt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Bill #{selectedBill.id}</p>
                  <p className="text-sm text-muted-foreground">{selectedBill.createdAt}</p>
                </div>
                <StatusBadge status={selectedBill.status} />
              </div>

              <div className="border-t border-b border-border py-4 space-y-3">
                {selectedBill.items.map((item, index) => (
                  <div key={index} className="flex justify-between">
                    <div>
                      <p className="font-medium">{item.description}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.quantity} x ${item.unitPrice}
                      </p>
                    </div>
                    <p className="font-medium">${item.total}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-2xl font-bold text-primary">
                  ${selectedBill.amount}
                </span>
              </div>

              {selectedBill.status === 'PENDING' && (
                <Button
                  className="w-full"
                  size="lg"
                  onClick={() => handlePay(selectedBill.id)}
                >
                  <CreditCard className="mr-2 h-5 w-5" />
                  Pay ${selectedBill.amount}
                </Button>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default MyBillsPage;
