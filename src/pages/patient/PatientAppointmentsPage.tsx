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
import { Plus, Calendar, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PatientAppointmentsPage: React.FC = () => {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  // Filter appointments for current patient (mock: p1)
  const patientAppointments = mockAppointments.filter((a) => a.patientId === 'p1');
  
  const filteredAppointments =
    statusFilter === 'all'
      ? patientAppointments
      : patientAppointments.filter((a) => a.status === statusFilter);

  const columns = [
    {
      key: 'doctorName',
      header: 'Doctor',
      render: (item: Appointment) => (
        <div>
          <p className="font-medium">{item.doctorName}</p>
          <p className="text-sm text-muted-foreground">{item.departmentName}</p>
        </div>
      ),
    },
    {
      key: 'date',
      header: 'Date & Time',
      render: (item: Appointment) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Calendar className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium">{item.date}</p>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" /> {item.time}
            </p>
          </div>
        </div>
      ),
    },
    { key: 'reason', header: 'Reason' },
    {
      key: 'status',
      header: 'Status',
      render: (item: Appointment) => <StatusBadge status={item.status} />,
    },
  ];

  return (
    <DashboardLayout>
      <PageHeader
        title="My Appointments"
        description="View all your scheduled and past appointments"
        action={
          <Button onClick={() => navigate('/patient-book')}>
            <Plus className="mr-2 h-4 w-4" />
            Book New
          </Button>
        }
      />

      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        {/* Filter */}
        <div className="mb-6">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Appointments</SelectItem>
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

export default PatientAppointmentsPage;
