import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import StatCard from '@/components/shared/StatCard';
import { Button } from '@/components/ui/button';
import { mockAppointments, mockPatients, mockBills } from '@/data/mockData';
import { UserPlus, Calendar, Receipt, Users, ArrowRight } from 'lucide-react';

const ReceptionistDashboard: React.FC = () => {
  const navigate = useNavigate();
  const todayAppointments = mockAppointments.filter((a) => a.date === '2024-12-16');
  const pendingBills = mockBills.filter((b) => b.status === 'PENDING');

  const quickActions = [
    {
      title: 'Register New Patient',
      description: 'Add a new patient to the system',
      icon: UserPlus,
      path: '/register-patient',
      variant: 'primary' as const,
    },
    {
      title: 'Book Appointment',
      description: 'Schedule a new appointment',
      icon: Calendar,
      path: '/book-appointment',
      variant: 'info' as const,
    },
    {
      title: 'Generate Bill',
      description: 'Create a new bill for services',
      icon: Receipt,
      path: '/generate-bill',
      variant: 'success' as const,
    },
  ];

  return (
    <DashboardLayout>
      <PageHeader
        title="Receptionist Dashboard"
        description="Manage patient registrations, appointments, and billing"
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
          title="Pending Bills"
          value={pendingBills.length}
          icon={Receipt}
          variant="warning"
        />
        <StatCard
          title="New Today"
          value={2}
          icon={UserPlus}
          variant="success"
        />
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.path}
                onClick={() => navigate(action.path)}
                className="group rounded-xl border border-border bg-card p-6 shadow-card text-left transition-all duration-300 hover:shadow-card-hover hover:border-primary/30"
              >
                <div className={`inline-flex p-3 rounded-lg bg-${action.variant}/10 mb-4`}>
                  <Icon className={`h-6 w-6 text-${action.variant}`} />
                </div>
                <h4 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                  {action.title}
                </h4>
                <p className="text-sm text-muted-foreground mb-4">{action.description}</p>
                <div className="flex items-center text-sm font-medium text-primary">
                  Get started
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Today's Appointments */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-card mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Today's Appointments</h3>
          <Button variant="outline" size="sm" onClick={() => navigate('/book-appointment')}>
            <Calendar className="mr-2 h-4 w-4" />
            Book New
          </Button>
        </div>
        {todayAppointments.length > 0 ? (
          <div className="space-y-3">
            {todayAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="flex items-center justify-between p-4 rounded-lg bg-secondary/30"
              >
                <div>
                  <p className="font-medium">{appointment.patientName}</p>
                  <p className="text-sm text-muted-foreground">
                    with {appointment.doctorName} • {appointment.departmentName}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{appointment.time}</p>
                  <p className="text-sm text-muted-foreground">{appointment.reason}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-8">No appointments for today</p>
        )}
      </div>

      {/* Pending Bills */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Pending Bills</h3>
          <Button variant="outline" size="sm" onClick={() => navigate('/generate-bill')}>
            <Receipt className="mr-2 h-4 w-4" />
            Generate Bill
          </Button>
        </div>
        {pendingBills.length > 0 ? (
          <div className="space-y-3">
            {pendingBills.map((bill) => (
              <div
                key={bill.id}
                className="flex items-center justify-between p-4 rounded-lg bg-warning/5 border border-warning/20"
              >
                <div>
                  <p className="font-medium">{bill.patientName}</p>
                  <p className="text-sm text-muted-foreground">Bill #{bill.id}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-lg">${bill.amount}</p>
                  <p className="text-sm text-warning">Pending</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-8">No pending bills</p>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ReceptionistDashboard;
