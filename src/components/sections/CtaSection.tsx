import React from 'react';
import { Calendar } from 'lucide-react';
import { CTA_DATA } from '../../data/cta';

export interface CtaSectionProps {
  readonly onBookCallClick: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onBookCallClick }) => {
  return (
    <section
      className="w-full max-w-[1280px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin py-32 border-t border-border-subtle relative overflow-hidden"
      id="book-call"
    >
      {/* Focal Glowing Auras */}
      <div
        data-animate="cta-glow"
        aria-hidden="true"
        className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-1/2 w-[700px] h-[360px] bg-primary-container/20 blur-[140px] rounded-full pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/3 right-1/4 w-[350px] h-[250px] bg-secondary-container/15 blur-[120px] rounded-full pointer-events-none"
      />

      <div
        data-animate="cta-box"
        className="relative rounded-2xl bg-surface-card border border-border-strong p-12 md:p-20 text-center flex flex-col items-center max-w-4xl mx-auto shadow-[0_0_50px_rgba(0,0,0,0.8)]"
      >
        {/* Urgency Banner Pill */}
        <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-black border border-secondary-container/40 mb-8 shadow-[0_0_15px_rgba(0,238,252,0.25)]">
          <span className="w-2 h-2 rounded-full bg-secondary-container animate-ping" />
          <span className="text-secondary-fixed font-label-sm text-label-sm font-semibold">
            {CTA_DATA.urgencyBanner}
          </span>
        </div>

        {/* Let's Meet Headline */}
        <h2 className="font-display-hero text-display-hero md:text-[72px] text-text-primary font-extrabold tracking-tight mb-6">
          {CTA_DATA.headline}
        </h2>

        <p className="font-body-lg text-body-lg text-text-muted max-w-xl mb-10 leading-relaxed">
          {CTA_DATA.subtext}
        </p>

        {/* Massive Action CTA Button */}
        <button
          type="button"
          onClick={onBookCallClick}
          className="inline-flex items-center justify-center gap-3 bg-primary-container hover:bg-inverse-primary text-text-primary font-label-md text-label-md px-10 py-5 rounded-xl shadow-[0_0_32px_rgba(124,58,237,0.5)] hover:shadow-[0_0_48px_rgba(124,58,237,0.75)] transition-all transform hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="text-base font-bold">{CTA_DATA.primaryCta}</span>
          <Calendar className="w-5 h-5" />
        </button>

        {/* Bottom Trust Metrics */}
        <div className="mt-14 pt-8 border-t border-border-subtle/80 w-full grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {CTA_DATA.metrics.map((metric) => (
            <div key={metric.label}>
              <span
                className={`font-headline-md text-headline-md font-bold block ${
                  metric.isHighlight ? 'text-secondary-container' : 'text-text-primary'
                }`}
              >
                {metric.value}
              </span>
              <span className="font-body-sm text-body-sm text-text-muted">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
