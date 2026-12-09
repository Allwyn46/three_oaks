import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FAQS_DATA } from '../../data/faqs';
import { Accordion } from '../ui/Accordion';

export interface FaqSectionProps {
  readonly onBookCallClick: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onBookCallClick }) => {
  return (
    <section
      className="w-full px-margin-mobile md:px-margin-tablet lg:px-margin py-28 border-t border-border-subtle"
      id="faqs"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* FAQs Left Header */}
        <div data-animate="section-header" className="lg:col-span-4 space-y-4">
          <div className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary-container" />
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest font-bold">
              {FAQS_DATA.overline}
            </span>
          </div>
          <h2
            data-split="lines"
            className="font-headline-lg text-headline-lg text-text-primary font-bold tracking-tight"
          >
            {FAQS_DATA.title}
          </h2>
          <p
            data-split="lines"
            className="font-body-md text-body-md text-text-muted leading-relaxed"
          >
            {FAQS_DATA.subtitle}
          </p>
          <div className="pt-4">
            <button
              type="button"
              onClick={onBookCallClick}
              className="inline-flex items-center gap-2 font-label-md text-label-md text-secondary-fixed hover:text-text-primary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-secondary-fixed"
            >
              <span>{FAQS_DATA.customQuestionText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* FAQs Right Accordions */}
        <div data-animate="faq-accordion" className="lg:col-span-8 flex flex-col space-y-3">
          <Accordion items={FAQS_DATA.faqs} allowMultiple={false} />
        </div>
      </div>
    </section>
  );
};
