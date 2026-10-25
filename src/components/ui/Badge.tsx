import React from 'react';

export type BadgeVariant = 'emerald' | 'violet' | 'glass' | 'neutral' | 'outline';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps {
  readonly variant?: BadgeVariant;
  readonly size?: BadgeSize;
  readonly pulseDot?: boolean;
  readonly pulseDotColor?: 'emerald' | 'violet';
  readonly icon?: React.ReactNode;
  readonly className?: string;
  readonly children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  size = 'sm',
  pulseDot = false,
  pulseDotColor = 'emerald',
  icon,
  className = '',
  children,
}) => {
  const sizeClasses = {
    sm: 'px-space-sm py-1 text-label-sm',
    md: 'px-space-md py-1.5 text-label-md',
  }[size];

  const variantClasses = {
    emerald: 'bg-secondary-fixed/20 text-secondary border border-secondary-fixed/40',
    violet: 'bg-primary-container text-on-primary-container',
    glass: 'bg-surface-container-lowest/10 backdrop-blur-md text-surface-container-lowest border border-surface-container-lowest/15',
    neutral: 'bg-surface-container-low text-on-surface shadow-sm',
    outline: 'border border-surface-variant bg-surface-container-lowest/90 backdrop-blur-md text-on-surface shadow-sm',
  }[variant];

  const dotColorClass = pulseDotColor === 'emerald' ? 'bg-secondary-fixed' : 'bg-primary-container';

  return (
    <span
      className={`inline-flex items-center gap-space-xs rounded-full font-label-sm uppercase tracking-wide select-none ${sizeClasses} ${variantClasses} ${className}`}
    >
      {pulseDot && (
        <span className="relative flex h-2 w-2 shrink-0">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dotColorClass}`} />
          <span className={`relative inline-flex rounded-full h-2 w-2 ${dotColorClass}`} />
        </span>
      )}
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
