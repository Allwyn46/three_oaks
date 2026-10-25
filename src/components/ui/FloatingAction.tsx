import React from 'react';
import { Calendar } from 'lucide-react';

export interface FloatingActionProps {
  readonly onBookCallClick: () => void;
}

export const FloatingAction: React.FC<FloatingActionProps> = ({ onBookCallClick }) => {
  return (
    <aside className="fixed bottom-space-lg right-space-lg z-40">
      <button
        type="button"
        onClick={onBookCallClick}
        aria-label="Book a Call"
        className="inline-flex items-center gap-space-sm px-space-lg py-space-md rounded-full bg-primary-container text-on-primary-container font-label-md text-label-md shadow-[0_12px_32px_rgba(109,74,255,0.38)] hover:bg-primary hover:shadow-[0_16px_36px_rgba(109,74,255,0.5)] transition-all duration-300 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <Calendar className="w-5 h-5 transition-transform duration-300 group-hover:scale-110 shrink-0" />
        <span className="font-semibold tracking-wide">Book a Call</span>
      </button>
    </aside>
  );
};
