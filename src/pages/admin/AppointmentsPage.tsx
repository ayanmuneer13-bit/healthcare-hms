import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockAppointments } from '@/data/mockData';
import { Appointment } from '@/types';
import { Search, Eye, Calendar } from 'lucide-react';

const AppointmentsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [appointments] = useState<Appointment[]>(mockAppointments);

  const filteredAppointments = appointments.filter(
    (a) =>
      a.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.departmentName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { key: 'patientName', header: 'Patient' },
    { key: 'doctorName', header: 'Doctor' },
    { key: 'departmentName', header: 'Department' },
    {
      key: 'date',
      header: 'Date & Time',
      render: (item: Appointment) => (
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span>
            {item.date} at {item.time}
          </span>
        </div>
      ),
    },
    { key: 'reason', header: 'Reason' },
    {
      key: 'status',
      header: 'Status',
      render: (item: Appointment) => <StatusBadge status={item.status} />,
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

  const statusCounts = {
    scheduled: appointments.filter((a) => a.status === 'SCHEDULED').length,
    inProgress: appointments.filter((a) => a.status === 'IN_PROGRESS').length,
    completed: appointments.filter((a) => a.status === 'COMPLETED').length,
    cancelled: appointments.filter((a) => a.status === 'CANCELLED').length,
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="All Appointments"
        description="View and manage all hospital appointments"
      />

      {/* Status Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="rounded-lg border border-info/20 bg-info/5 p-4">
          <p className="text-2xl font-bold text-info">{statusCounts.scheduled}</p>
          <p className="text-sm text-muted-foreground">Scheduled</p>
        </div>
        <div className="rounded-lg border border-warning/20 bg-warning/5 p-4">
          <p className="text-2xl font-bold text-warning">{statusCounts.inProgress}</p>
          <p className="text-sm text-muted-foreground">In Progress</p>
        </div>
        <div className="rounded-lg border border-success/20 bg-success/5 p-4">
          <p className="text-2xl font-bold text-success">{statusCounts.completed}</p>
          <p className="text-sm text-muted-foreground">Completed</p>
        </div>
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
          <p className="text-2xl font-bold text-destructive">{statusCounts.cancelled}</p>
          <p className="text-sm text-muted-foreground">Cancelled</p>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search appointments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <DataTable
          columns={columns}
          data={filteredAppointments}
          emptyMessage="No appointments found"
        />
      </div>
    </DashboardLayout>
  );
};

export default AppointmentsPage;
