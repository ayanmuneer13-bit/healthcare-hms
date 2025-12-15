import React from 'react';
import { cn } from '@/lib/utils';

type Status = 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'PENDING' | 'PAID';

interface StatusBadgeProps {
  status: Status;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const statusStyles: Record<Status, string> = {
    SCHEDULED: 'bg-info/10 text-info border-info/20',
    IN_PROGRESS: 'bg-warning/10 text-warning border-warning/20',
    COMPLETED: 'bg-success/10 text-success border-success/20',
    CANCELLED: 'bg-destructive/10 text-destructive border-destructive/20',
    PENDING: 'bg-warning/10 text-warning border-warning/20',
    PAID: 'bg-success/10 text-success border-success/20',
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
        statusStyles[status]
      )}
    >
      {status.replace('_', ' ')}
    </span>
  );
};

export default StatusBadge;
