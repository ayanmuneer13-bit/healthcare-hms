import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import StatCard from '@/components/shared/StatCard';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';
import { mockDoctors, mockAppointments, mockBills } from '@/data/mockData';
import { Users, Calendar, DollarSign, Building2, TrendingUp } from 'lucide-react';
import { Appointment, Bill } from '@/types';

const AdminDashboard: React.FC = () => {
  const totalRevenue = mockBills.reduce((sum, bill) => sum + bill.amount, 0);
  const pendingBills = mockBills.filter((b) => b.status === 'PENDING').length;

  const appointmentColumns = [
    { key: 'patientName', header: 'Patient' },
    { key: 'doctorName', header: 'Doctor' },
    { key: 'departmentName', header: 'Department' },
    { key: 'date', header: 'Date' },
    { key: 'time', header: 'Time' },
    {
      key: 'status',
      header: 'Status',
      render: (item: Appointment) => <StatusBadge status={item.status} />,
    },
  ];

  const billColumns = [
    { key: 'patientName', header: 'Patient' },
    {
      key: 'amount',
      header: 'Amount',
      render: (item: Bill) => <span className="font-semibold">${item.amount}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (item: Bill) => <StatusBadge status={item.status} />,
    },
    { key: 'createdAt', header: 'Date' },
  ];

  return (
    <DashboardLayout>
      <PageHeader
        title="Admin Dashboard"
        description="Overview of hospital operations and statistics"
      />

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard
          title="Total Doctors"
          value={mockDoctors.length}
          icon={Users}
          variant="primary"
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Appointments Today"
          value={mockAppointments.filter((a) => a.date === '2024-12-16').length}
          icon={Calendar}
          variant="info"
          trend={{ value: 8, isPositive: true }}
        />
        <StatCard
          title="Total Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          icon={DollarSign}
          variant="success"
          trend={{ value: 15, isPositive: true }}
        />
        <StatCard
          title="Departments"
          value={4}
          icon={Building2}
          variant="warning"
        />
      </div>

      {/* Quick Stats */}
      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Performance Overview</h3>
            <TrendingUp className="h-5 w-5 text-success" />
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Appointment Completion Rate</span>
                <span className="font-medium">85%</span>
              </div>
              <div className="h-2 rounded-full bg-secondary">
                <div className="h-full w-[85%] rounded-full bg-primary transition-all duration-500" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Bill Collection Rate</span>
                <span className="font-medium">72%</span>
              </div>
              <div className="h-2 rounded-full bg-secondary">
                <div className="h-full w-[72%] rounded-full bg-success transition-all duration-500" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Doctor Availability</span>
                <span className="font-medium">75%</span>
              </div>
              <div className="h-2 rounded-full bg-secondary">
                <div className="h-full w-[75%] rounded-full bg-info transition-all duration-500" />
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-secondary/50 p-4">
              <p className="text-2xl font-bold text-primary">{mockDoctors.filter((d) => d.available).length}</p>
              <p className="text-sm text-muted-foreground">Available Doctors</p>
            </div>
            <div className="rounded-lg bg-secondary/50 p-4">
              <p className="text-2xl font-bold text-warning">{pendingBills}</p>
              <p className="text-sm text-muted-foreground">Pending Bills</p>
            </div>
            <div className="rounded-lg bg-secondary/50 p-4">
              <p className="text-2xl font-bold text-success">
                {mockAppointments.filter((a) => a.status === 'COMPLETED').length}
              </p>
              <p className="text-sm text-muted-foreground">Completed Today</p>
            </div>
            <div className="rounded-lg bg-secondary/50 p-4">
              <p className="text-2xl font-bold text-info">
                {mockAppointments.filter((a) => a.status === 'SCHEDULED').length}
              </p>
              <p className="text-sm text-muted-foreground">Upcoming</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tables */}
      <div className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <h3 className="text-lg font-semibold mb-4">Recent Appointments</h3>
          <DataTable columns={appointmentColumns} data={mockAppointments.slice(0, 5)} />
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <h3 className="text-lg font-semibold mb-4">Recent Bills</h3>
          <DataTable columns={billColumns} data={mockBills.slice(0, 5)} />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
