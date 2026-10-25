import React from 'react';
import { PARTNERS_LIST, PARTNERS_LABEL } from '../../data/partners';

export const ClientMarquee: React.FC = () => {
  return (
    <section className="w-full border-y border-border-subtle/70 bg-surface-card/40 py-8 relative overflow-hidden backdrop-blur-sm">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin mb-6 text-center">
        <span className="font-label-sm text-label-sm uppercase tracking-widest text-text-muted/80 font-semibold">
          {PARTNERS_LABEL}
        </span>
      </div>

      {/* Seamless Marquee Track */}
      <div className="flex overflow-x-hidden select-none [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee-track flex gap-x-12 items-center text-text-muted py-2">
          {PARTNERS_LIST.map((brand) => (
            <React.Fragment key={`brand-1-${brand}`}>
              <span className="font-headline-sm text-headline-sm font-semibold tracking-tight text-on-surface-variant hover:text-text-primary transition-colors whitespace-nowrap cursor-default">
                {brand}
              </span>
              <span className="text-border-strong font-bold">/</span>
            </React.Fragment>
          ))}

          {/* Duplicate track for seamless infinite loop */}
          {PARTNERS_LIST.map((brand) => (
            <React.Fragment key={`brand-2-${brand}`}>
              <span
                aria-hidden="true"
                className="font-headline-sm text-headline-sm font-semibold tracking-tight text-on-surface-variant hover:text-text-primary transition-colors whitespace-nowrap cursor-default"
              >
                {brand}
              </span>
              <span aria-hidden="true" className="text-border-strong font-bold">
                /
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};
