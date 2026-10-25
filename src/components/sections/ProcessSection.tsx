import React from 'react';
import { PROCESS_DATA, ProcessStep } from '../../data/process';

export const ProcessSection: React.FC = () => {
  const getNumberBadgeClasses = (variant: ProcessStep['numberVariant']) => {
    switch (variant) {
      case 'primary':
        return 'bg-primary-container text-on-primary-container shadow-md';
      case 'secondary':
        return 'bg-secondary text-on-secondary shadow-md';
      case 'neutral':
      default:
        return 'bg-surface-container text-on-surface';
    }
  };

  return (
    <section className="w-full py-space-xl bg-surface-container-low px-margin-mobile md:px-margin border-y border-surface-variant/30">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div data-animate="section-header" className="mb-space-xl text-center md:text-left">
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest block mb-space-xs font-semibold">
            {PROCESS_DATA.overline}
          </span>
          <h2 className="font-headline-xl text-headline-xl text-on-surface tracking-tight">
            {PROCESS_DATA.title}
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-1">
            {PROCESS_DATA.subtitle}
          </p>
        </div>

        {/* 4-Step Grid with Progress Line */}
        <div className="relative">
          {/* Subtle Desktop Connector Track */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-12 left-12 right-12 h-0.5 bg-surface-variant/40 -z-0"
          >
            <div
              data-animate="process-line"
              className="h-full bg-gradient-to-r from-primary-container via-primary to-secondary w-full origin-left scale-x-0"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-space-md relative z-10">
            {PROCESS_DATA.steps.map((step) => (
              <div
                key={step.stepNumber}
                data-animate="process-step"
                className="flex flex-col bg-surface-container-lowest p-space-lg rounded-lg shadow-sm border border-surface-variant/30 transition-transform duration-300 hover:-translate-y-1"
              >
                {/* Number Bubble */}
                <div
                  className={`w-10 h-10 rounded-full font-headline-sm text-headline-sm font-bold flex items-center justify-center mb-space-md ${getNumberBadgeClasses(
                    step.numberVariant
                  )}`}
                >
                  {step.stepNumber}
                </div>

                <h3 className="font-headline-md text-headline-md text-on-surface mb-space-xs">
                  {step.title}
                </h3>

                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
