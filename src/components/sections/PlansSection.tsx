import React from 'react';
import { Check } from 'lucide-react';
import { PLANS_DATA, PlanItem } from '../../data/plans';

export interface PlansSectionProps {
  readonly onSelectPlan: (plan: PlanItem) => void;
}

export const PlansSection: React.FC<PlansSectionProps> = ({ onSelectPlan }) => {
  return (
    <section className="w-full bg-black py-28 relative overflow-hidden" id="plans">
      {/* Massive Headline */}
      <div className="w-full px-margin-mobile md:px-margin-tablet lg:px-margin mb-16">
        <h2
          data-animate="section-header"
          data-split="chars"
          className="text-[76px] sm:text-[100px] md:text-[130px] lg:text-[150px] font-extrabold text-white leading-[0.9] tracking-tight select-none"
        >
          {PLANS_DATA.title}
        </h2>
      </div>

      <div className="w-full px-margin-mobile md:px-margin-tablet lg:px-margin">
        {/* 3 Solid Bordered Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PLANS_DATA.plans.map((plan) => (
            <div
              key={plan.id}
              data-animate="plan-card"
              className="flex flex-col justify-between rounded-2xl p-8 sm:p-9 bg-black border border-white/20 hover:border-white/40 transition-all duration-300"
            >
              <div>
                <h3
                  data-split="lines"
                  className="text-2xl font-bold text-white mb-4 tracking-tight"
                >
                  {plan.name}
                </h3>
                <p
                  data-split="lines"
                  className="text-white/75 text-sm sm:text-base leading-relaxed mb-8 min-h-[72px]"
                >
                  {plan.description}
                </p>
                <div className="w-full h-px bg-white/10 mb-8" />

                {/* Clean checkmark list with white check icon */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3.5">
                      <Check className="w-4 h-4 text-white font-bold shrink-0 mt-1" />
                      <span
                        data-split="lines"
                        className="text-white/90 text-sm sm:text-base font-normal"
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Vibrant Green Pill Button matching Image 4 */}
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => onSelectPlan(PLANS_DATA.plans[0])}
            className="inline-flex items-center justify-center bg-brand-green hover:bg-brand-green-hover text-black font-semibold text-base px-8 py-3.5 rounded-full shadow-[0_0_24px_rgba(74,222,128,0.35)] hover:shadow-[0_0_35px_rgba(74,222,128,0.55)] transition-all transform hover:scale-[1.02] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
          >
            {PLANS_DATA.ctaText}
          </button>
        </div>
      </div>
    </section>
  );
};
