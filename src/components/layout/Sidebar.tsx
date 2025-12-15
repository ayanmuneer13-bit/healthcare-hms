import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';
import { UserRole } from '@/types';
import {
  LayoutDashboard,
  Users,
  Building2,
  Calendar,
  Receipt,
  UserPlus,
  ClipboardList,
  FileText,
  Stethoscope,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'DOCTOR', 'RECEPTIONIST', 'PATIENT'] },
  { label: 'Doctors', path: '/doctors', icon: Stethoscope, roles: ['ADMIN'] },
  { label: 'Departments', path: '/departments', icon: Building2, roles: ['ADMIN'] },
  { label: 'All Appointments', path: '/appointments', icon: Calendar, roles: ['ADMIN'] },
  { label: 'Billing Records', path: '/billing', icon: Receipt, roles: ['ADMIN'] },
  { label: 'My Appointments', path: '/my-appointments', icon: ClipboardList, roles: ['DOCTOR'] },
  { label: 'Patient Details', path: '/patients', icon: Users, roles: ['DOCTOR'] },
  { label: 'Register Patient', path: '/register-patient', icon: UserPlus, roles: ['RECEPTIONIST'] },
  { label: 'Book Appointment', path: '/book-appointment', icon: Calendar, roles: ['RECEPTIONIST'] },
  { label: 'Generate Bill', path: '/generate-bill', icon: FileText, roles: ['RECEPTIONIST'] },
  { label: 'My Appointments', path: '/patient-appointments', icon: Calendar, roles: ['PATIENT'] },
  { label: 'Book Appointment', path: '/patient-book', icon: ClipboardList, roles: ['PATIENT'] },
  { label: 'My Bills', path: '/my-bills', icon: Receipt, roles: ['PATIENT'] },
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const location = useLocation();

  const filteredNavItems = navItems.filter(
    (item) => user && item.roles.includes(user.role)
  );

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-16 z-50 h-[calc(100vh-4rem)] w-64 border-r border-border bg-card transition-transform duration-300 md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Mobile close button */}
          <div className="flex items-center justify-end p-4 md:hidden">
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
            {filteredNavItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="border-t border-border p-4">
            <div className="rounded-lg bg-secondary/50 p-3">
              <p className="text-xs text-muted-foreground">
                Logged in as
              </p>
              <p className="text-sm font-medium truncate">{user?.email}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
