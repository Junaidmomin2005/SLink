import React from 'react';
import { Lock } from 'lucide-react';

interface ServiceClosedButtonProps {
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  caption?: string;
  className?: string;
}

/**
 * Canonical terminal-step action button enforced across every workflow.
 * Permanently disabled, non-clickable, styled in a locked crimson-slate state.
 */
export const ServiceClosedButton: React.FC<ServiceClosedButtonProps> = ({
  fullWidth = false,
  size = 'md',
  caption,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'min-h-[40px] px-3.5 py-2 text-xs',
    md: 'min-h-[44px] px-5 py-2.5 text-sm',
    lg: 'min-h-[48px] px-6 py-3 text-sm sm:text-[15px]',
  }[size];

  return (
    <div className={`${fullWidth ? 'w-full' : 'inline-flex flex-col'} ${className}`}>
      <button
        type="button"
        disabled={true}
        aria-disabled="true"
        className={`${fullWidth ? 'w-full' : ''} ${sizeClasses} inline-flex items-center justify-center gap-2 rounded-lg border border-[#FECACA] bg-[#FEF2F2] font-semibold text-[#B91C1C] opacity-90 shadow-sm cursor-not-allowed select-none transition-none`}
      >
        <Lock className="h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
        <span>All services are temporarily closed</span>
      </button>
      {caption && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full bg-[#DC2626]"
            aria-hidden="true"
          />
          <span>{caption}</span>
        </p>
      )}
    </div>
  );
};
