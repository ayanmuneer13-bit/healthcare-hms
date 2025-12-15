import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import StatCard from '@/components/shared/StatCard';
import StatusBadge from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { mockAppointments, mockBills } from '@/data/mockData';
import { Calendar, Receipt, Clock, CheckCircle, Plus } from 'lucide-react';

const PatientDashboard: React.FC = () => {
  const navigate = useNavigate();
  
  // Filter for current patient (mock: using p1)
  const patientAppointments = mockAppointments.filter((a) => a.patientId === 'p1');
  const patientBills = mockBills.filter((b) => b.patientId === 'p1');
  const upcomingAppointments = patientAppointments.filter((a) => a.status === 'SCHEDULED');
  const pendingBills = patientBills.filter((b) => b.status === 'PENDING');
  const totalDue = pendingBills.reduce((sum, b) => sum + b.amount, 0);

  return (
    <DashboardLayout>
      <PageHeader
        title="Patient Dashboard"
        description="View your appointments and manage your healthcare"
        action={
          <Button onClick={() => navigate('/patient-book')}>
            <Plus className="mr-2 h-4 w-4" />
            Book Appointment
          </Button>
        }
      />

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard
          title="Upcoming Appointments"
          value={upcomingAppointments.length}
          icon={Calendar}
          variant="primary"
        />
        <StatCard
          title="Completed Visits"
          value={patientAppointments.filter((a) => a.status === 'COMPLETED').length}
          icon={CheckCircle}
          variant="success"
        />
        <StatCard
          title="Pending Bills"
          value={pendingBills.length}
          icon={Receipt}
          variant="warning"
        />
        <StatCard
          title="Amount Due"
          value={`$${totalDue}`}
          icon={Clock}
          variant="info"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upcoming Appointments */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Upcoming Appointments</h3>
            <Button variant="ghost" size="sm" onClick={() => navigate('/patient-appointments')}>
              View all
            </Button>
          </div>
          {upcomingAppointments.length > 0 ? (
            <div className="space-y-3">
              {upcomingAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="p-4 rounded-lg bg-primary/5 border border-primary/10"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-medium">{appointment.doctorName}</p>
                      <p className="text-sm text-muted-foreground">{appointment.departmentName}</p>
                    </div>
                    <StatusBadge status={appointment.status} />
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {appointment.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {appointment.time}
                    </span>
                  </div>
                  <p className="text-sm mt-2">{appointment.reason}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">No upcoming appointments</p>
              <Button onClick={() => navigate('/patient-book')}>
                <Plus className="mr-2 h-4 w-4" />
                Book Now
              </Button>
            </div>
          )}
        </div>

        {/* Recent Bills */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Bills</h3>
            <Button variant="ghost" size="sm" onClick={() => navigate('/my-bills')}>
              View all
            </Button>
          </div>
          {patientBills.length > 0 ? (
            <div className="space-y-3">
              {patientBills.map((bill) => (
                <div
                  key={bill.id}
                  className={`p-4 rounded-lg border ${
                    bill.status === 'PENDING'
                      ? 'bg-warning/5 border-warning/20'
                      : 'bg-success/5 border-success/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium">Bill #{bill.id}</p>
                    <StatusBadge status={bill.status} />
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">{bill.createdAt}</p>
                    <p className="font-semibold text-lg">${bill.amount}</p>
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground">
                    {bill.items.length} item(s)
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">No bills found</p>
          )}
        </div>
      </div>

      {/* Health Tips */}
      <div className="mt-6 rounded-xl border border-border bg-gradient-to-r from-primary/5 to-info/5 p-6 shadow-card">
        <h3 className="text-lg font-semibold mb-3">Health Tips</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="p-4 rounded-lg bg-card/80">
            <p className="font-medium mb-1">Stay Hydrated</p>
            <p className="text-sm text-muted-foreground">Drink at least 8 glasses of water daily</p>
          </div>
          <div className="p-4 rounded-lg bg-card/80">
            <p className="font-medium mb-1">Regular Exercise</p>
            <p className="text-sm text-muted-foreground">30 minutes of activity keeps you healthy</p>
          </div>
          <div className="p-4 rounded-lg bg-card/80">
            <p className="font-medium mb-1">Regular Checkups</p>
            <p className="text-sm text-muted-foreground">Annual health screenings are important</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PatientDashboard;
