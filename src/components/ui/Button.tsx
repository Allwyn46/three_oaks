import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';

export type ButtonVariant = 'primary' | 'secondary-light' | 'secondary-dark' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly icon?: React.ReactNode;
  readonly iconPosition?: 'left' | 'right';
  readonly fullWidth?: boolean;
  readonly asAnchor?: boolean;
  readonly href?: string;
  readonly children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  fullWidth = false,
  asAnchor = false,
  href,
  className = '',
  children,
  onClick,
  disabled,
  ...rest
}) => {
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement | null>(null);

  const { contextSafe } = useGSAP({ scope: buttonRef });

  const handleMouseEnter = contextSafe?.(() => {
    if (disabled) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.to(buttonRef.current, {
      y: -2,
      duration: 0.25,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  });

  const handleMouseLeave = contextSafe?.(() => {
    if (disabled) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.to(buttonRef.current, {
      y: 0,
      duration: 0.25,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  });

  const sizeClasses = {
    sm: 'px-space-md py-1.5 text-label-sm',
    md: 'px-space-lg py-space-sm text-label-md',
    lg: 'px-space-xl py-space-md text-headline-sm',
  }[size];

  const variantClasses = {
    primary:
      'bg-primary-container text-on-primary-container hover:bg-primary shadow-[0_0_24px_rgba(109,74,255,0.3)] hover:shadow-[0_0_28px_rgba(109,74,255,0.45)]',
    'secondary-light':
      'bg-surface-container-lowest text-on-surface border border-surface-variant hover:bg-surface-container',
    'secondary-dark':
      'bg-surface-container-lowest/10 text-surface-container-lowest border border-surface-container-highest/20 backdrop-blur-md hover:bg-surface-container-lowest/20',
    ghost:
      'bg-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container',
  }[variant];

  const baseClasses = `inline-flex items-center justify-center gap-space-xs rounded-full font-label-md transition-all duration-300 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
    fullWidth ? 'w-full' : 'w-auto'
  } ${sizeClasses} ${variantClasses} ${
    disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''
  } ${className}`;

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="inline-flex shrink-0">{icon}</span>}
    </>
  );

  if (asAnchor && href) {
    return (
      <a
        ref={buttonRef as React.Ref<HTMLAnchorElement>}
        href={href}
        className={baseClasses}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
        aria-disabled={disabled}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={buttonRef as React.Ref<HTMLButtonElement>}
      type="button"
      className={baseClasses}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      disabled={disabled}
      {...rest}
    >
      {content}
    </button>
  );
};
