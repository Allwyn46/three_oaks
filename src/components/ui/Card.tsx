import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';

export type CardVariant = 'light' | 'dark' | 'glass' | 'highlighted' | 'nested';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg' | 'xl';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  readonly variant?: CardVariant;
  readonly padding?: CardPadding;
  readonly hoverLift?: boolean;
  readonly children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  variant = 'light',
  padding = 'lg',
  hoverLift = false,
  className = '',
  children,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const { contextSafe } = useGSAP({ scope: cardRef });

  const handleMouseEnter = contextSafe?.(() => {
    if (!hoverLift) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.to(cardRef.current, {
      y: -4,
      duration: 0.3,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  });

  const handleMouseLeave = contextSafe?.(() => {
    if (!hoverLift) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.to(cardRef.current, {
      y: 0,
      duration: 0.3,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  });

  const paddingClasses = {
    none: 'p-0',
    sm: 'p-space-sm',
    md: 'p-space-md',
    lg: 'p-space-lg md:p-space-xl',
    xl: 'p-space-xl',
  }[padding];

  const variantClasses = {
    light:
      'bg-surface-container-lowest text-on-surface shadow-md border border-surface-variant/40',
    dark:
      'bg-inverse-surface text-inverse-on-surface border border-surface-container-highest/20',
    glass:
      'bg-surface-container-lowest/5 backdrop-blur-xl text-surface-container-lowest border border-surface-container-lowest/10 shadow-xl',
    highlighted:
      'bg-surface-container-lowest text-on-surface shadow-2xl border-2 border-primary-container ring-4 ring-primary-container/10',
    nested:
      'bg-surface-container-low text-on-surface border border-surface-variant/30',
  }[variant];

  return (
    <div
      ref={cardRef}
      className={`rounded-lg transition-shadow duration-300 ${variantClasses} ${paddingClasses} ${
        hoverLift ? 'hover:shadow-xl cursor-default' : ''
      } ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      {children}
    </div>
  );
};
