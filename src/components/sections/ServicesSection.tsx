import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';
import { SERVICES_DATA } from '../../data/services';

export const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { contextSafe } = useGSAP({ scope: sectionRef });

  const animateRow = contextSafe((row: HTMLElement, active: boolean) => {
    const bg = row.querySelector<HTMLElement>('[data-service-bg]');
    const title = row.querySelector<HTMLElement>('[data-service-title]');
    const desc = row.querySelector<HTMLElement>('[data-service-desc]');
    if (!bg || !title || !desc) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? 0 : 0.32;
    const ease = active ? 'power3.out' : 'power2.out';

    gsap.to(bg, { scaleY: active ? 1 : 0, duration, ease, overwrite: 'auto' });
    gsap.to(title, {
      x: active && !reduced ? 12 : 0,
      color: active ? '#000000' : '#ffffff',
      duration,
      ease,
      overwrite: 'auto',
    });
    gsap.to(desc, {
      color: active ? '#000000' : 'rgba(255, 255, 255, 0.85)',
      duration,
      ease,
      overwrite: 'auto',
    });
  });

  return (
    <section
      ref={sectionRef}
      className="w-full bg-black py-28 relative overflow-hidden"
      id="services"
    >
      {/* Massive Headline */}
      <div className="w-full px-margin-mobile md:px-margin-tablet lg:px-margin mb-16">
        <h2
          data-animate="section-header"
          data-split="chars"
          className="text-[76px] sm:text-[100px] md:text-[130px] lg:text-[150px] font-extrabold text-text-primary leading-[0.9] tracking-tight select-none"
        >
          {SERVICES_DATA.title}
        </h2>
      </div>

      {/* Minimalist horizontal stacked row list */}
      <div className="w-full">
        <div className="border-t border-white/15 divide-y divide-white/15">
          {SERVICES_DATA.services.map((service) => (
            <div
              key={service.id}
              data-animate="service-row"
              onMouseEnter={(e) => animateRow(e.currentTarget, true)}
              onMouseLeave={(e) => animateRow(e.currentTarget, false)}
              className="relative overflow-hidden py-10 md:py-14 px-margin-mobile md:px-margin-tablet lg:px-margin grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
            >
              <span
                data-service-bg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-white"
                style={{ transform: 'scaleY(0)', transformOrigin: 'bottom' }}
              />
              <div className="relative z-10 md:col-span-5">
                <h3
                  data-service-title
                  data-split="lines"
                  className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
                >
                  {service.title}
                </h3>
              </div>
              <div className="relative z-10 md:col-span-7">
                <p
                  data-service-desc
                  data-split="lines"
                  className="text-white/85 text-base sm:text-lg leading-relaxed font-normal max-w-xl"
                >
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
