import React from 'react';
import { CheckCircle2, Clock, AlertTriangle, Lock } from 'lucide-react';

export type BadgeVariant = 'verified' | 'pending' | 'flagged' | 'locked' | 'cobalt';

interface StatusBadgeProps {
  variant: BadgeVariant;
  label: string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  variant,
  label,
  className = '',
}) => {
  const styles: Record<BadgeVariant, string> = {
    verified: 'bg-emerald-50 text-[#059669] border-emerald-200',
    pending: 'bg-amber-50 text-amber-700 border-amber-200',
    flagged: 'bg-red-50 text-[#B91C1C] border-red-200',
    locked: 'bg-slate-100 text-[#475569] border-slate-200',
    cobalt: 'bg-blue-50 text-[#1D4ED8] border-blue-200',
  };

  const icons: Record<BadgeVariant, React.ReactNode> = {
    verified: <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
    pending: <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
    flagged: <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
    locked: <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
    cobalt: <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[variant]} ${className}`}
    >
      {icons[variant]}
      <span>{label}</span>
    </span>
  );
};
