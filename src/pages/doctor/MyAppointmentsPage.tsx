import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { mockAppointments } from '@/data/mockData';
import { Appointment } from '@/types';
import { Play, Check, Eye } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const MyAppointmentsPage: React.FC = () => {
  const { toast } = useToast();
  const [appointments, setAppointments] = useState<Appointment[]>(
    mockAppointments.filter((a) => a.doctorId === 'd1')
  );
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredAppointments =
    statusFilter === 'all'
      ? appointments
      : appointments.filter((a) => a.status === statusFilter);

  const updateStatus = (id: string, status: Appointment['status']) => {
    setAppointments(
      appointments.map((a) => (a.id === id ? { ...a, status } : a))
    );
    toast({ title: `Appointment marked as ${status.toLowerCase()}` });
  };

  const columns = [
    { key: 'patientName', header: 'Patient' },
    { key: 'date', header: 'Date' },
    { key: 'time', header: 'Time' },
    { key: 'reason', header: 'Reason' },
    {
      key: 'status',
      header: 'Status',
      render: (item: Appointment) => <StatusBadge status={item.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item: Appointment) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm">
            <Eye className="h-4 w-4" />
          </Button>
          {item.status === 'SCHEDULED' && (
            <Button
              variant="ghost"
              size="sm"
              className="text-info"
              onClick={() => updateStatus(item.id, 'IN_PROGRESS')}
            >
              <Play className="h-4 w-4" />
            </Button>
          )}
          {item.status === 'IN_PROGRESS' && (
            <Button
              variant="ghost"
              size="sm"
              className="text-success"
              onClick={() => updateStatus(item.id, 'COMPLETED')}
            >
              <Check className="h-4 w-4" />
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <PageHeader
        title="My Appointments"
        description="View and manage your assigned appointments"
      />

      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        {/* Filter */}
        <div className="mb-6">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="SCHEDULED">Scheduled</SelectItem>
              <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
              <SelectItem value="COMPLETED">Completed</SelectItem>
              <SelectItem value="CANCELLED">Cancelled</SelectItem>
            </SelectContent>
          </Select>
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

export default MyAppointmentsPage;
