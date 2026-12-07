// From Uiverse.io by vinodjangid07 - https://uiverse.io/vinodjangid07/heavy-badger-29
// MIT License, Copyright (c) vinodjangid07 (Vinod Jangid)

import React from 'react';
import { Phone } from 'lucide-react';

export interface BookCallButtonProps {
  readonly onClick: () => void;
  readonly label?: string;
  readonly className?: string;
}

export const BookCallButton: React.FC<BookCallButtonProps> = ({
  onClick,
  label = 'Book A Call',
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`synaapse-call-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black ${className}`}
    >
      <span aria-hidden="true" className="synaapse-call-btn-icon">
        <Phone className="w-3.5 h-3.5 fill-black text-black shrink-0" />
      </span>
      <span className="synaapse-call-btn-text">{label}</span>
    </button>
  );
};
