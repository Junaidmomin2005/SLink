import React from 'react';

interface SLinkLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export const SLinkLogo: React.FC<SLinkLogoProps> = ({
  variant = 'dark',
  size = 'md',
}) => {
  const iconDim = size === 'sm' ? 28 : 34;
  const textColor = variant === 'light' ? 'text-white' : 'text-[#0F172A]';
  const subColor = variant === 'light' ? 'text-slate-400' : 'text-[#475569]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="9"
          fill={variant === 'light' ? '#111C30' : '#0B1220'}
        />
        <rect
          x="0.5"
          y="0.5"
          width="35"
          height="35"
          rx="8.5"
          stroke={variant === 'light' ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.12)'}
        />
        <path
          d="M18 6.5L27.5 12V24L18 29.5L8.5 24V12L18 6.5Z"
          stroke="#10B981"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M14.5 16.5C14.5 14.8431 15.8431 13.5 17.5 13.5H20.5C22.1569 13.5 23.5 14.8431 23.5 16.5C23.5 18.1569 22.1569 19.5 20.5 19.5H15.5C13.8431 19.5 12.5 20.8431 12.5 22.5C12.5 24.1569 13.8431 25.5 15.5 25.5H18.5C20.1569 25.5 21.5 24.1569 21.5 22.5"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-tight ${
            size === 'sm' ? 'text-lg' : 'text-[19px]'
          } ${textColor}`}
        >
          SLink
        </span>
        <span className={`font-mono text-[9.5px] tracking-wider uppercase ${subColor}`}>
          slink.in
        </span>
      </span>
    </span>
  );
};
