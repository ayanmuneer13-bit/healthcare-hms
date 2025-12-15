import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import StatCard from '@/components/shared/StatCard';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { mockAppointments, mockPatients } from '@/data/mockData';
import { Calendar, Users, Clock, CheckCircle, Eye, Play, Check } from 'lucide-react';
import { Appointment } from '@/types';

const DoctorDashboard: React.FC = () => {
  // Filter appointments for the current doctor (mock: using d1)
  const doctorAppointments = mockAppointments.filter((a) => a.doctorId === 'd1');
  const todayAppointments = doctorAppointments.filter((a) => a.date === '2024-12-16');
  const completedToday = todayAppointments.filter((a) => a.status === 'COMPLETED').length;
  const inProgress = doctorAppointments.filter((a) => a.status === 'IN_PROGRESS').length;

  const appointmentColumns = [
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
            <Button variant="ghost" size="sm" className="text-info">
              <Play className="h-4 w-4" />
            </Button>
          )}
          {item.status === 'IN_PROGRESS' && (
            <Button variant="ghost" size="sm" className="text-success">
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
        title="Doctor Dashboard"
        description="Manage your appointments and patient consultations"
      />

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard
          title="Today's Appointments"
          value={todayAppointments.length}
          icon={Calendar}
          variant="primary"
        />
        <StatCard
          title="Total Patients"
          value={mockPatients.length}
          icon={Users}
          variant="info"
        />
        <StatCard
          title="In Progress"
          value={inProgress}
          icon={Clock}
          variant="warning"
        />
        <StatCard
          title="Completed Today"
          value={completedToday}
          icon={CheckCircle}
          variant="success"
        />
      </div>

      {/* Today's Schedule */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-card mb-6">
        <h3 className="text-lg font-semibold mb-4">Today's Schedule</h3>
        {todayAppointments.length > 0 ? (
          <div className="space-y-3">
            {todayAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                    {appointment.time.split(':')[0]}
                  </div>
                  <div>
                    <p className="font-medium">{appointment.patientName}</p>
                    <p className="text-sm text-muted-foreground">{appointment.reason}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">{appointment.time}</span>
                  <StatusBadge status={appointment.status} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-8">No appointments scheduled for today</p>
        )}
      </div>

      {/* All Appointments */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <h3 className="text-lg font-semibold mb-4">All Assigned Appointments</h3>
        <DataTable columns={appointmentColumns} data={doctorAppointments} />
      </div>
    </DashboardLayout>
  );
};

export default DoctorDashboard;
