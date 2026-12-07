import React from 'react';
import { SERVICES_DATA } from '../../data/services';

export const ServicesSection: React.FC = () => {
  return (
    <section className="w-full bg-black py-28 relative overflow-hidden" id="services">
      {/* Massive Headline */}
      <div className="w-full px-margin-mobile md:px-margin-tablet lg:px-margin mb-16">
        <h2
          data-animate="section-header"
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
              className="py-10 md:py-14 px-margin-mobile md:px-margin-tablet lg:px-margin grid grid-cols-1 md:grid-cols-12 gap-6 items-start group hover:bg-white transition-colors duration-200"
            >
              <div className="md:col-span-5">
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-black transition-colors duration-200">
                  {service.title}
                </h3>
              </div>
              <div className="md:col-span-7">
                <p className="text-white/85 group-hover:text-black text-base sm:text-lg leading-relaxed font-normal max-w-xl transition-colors duration-200">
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
