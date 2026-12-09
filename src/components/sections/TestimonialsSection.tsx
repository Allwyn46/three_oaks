import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../../data/testimonials';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="w-full px-margin-mobile md:px-margin-tablet lg:px-margin py-28 border-t border-border-subtle">
      {/* Header */}
      <div data-animate="section-header" className="max-w-2xl mb-16">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-secondary-container" />
          <span className="font-label-sm text-label-sm text-secondary-fixed uppercase tracking-widest font-bold">
            {TESTIMONIALS_DATA.overline}
          </span>
        </div>
        <h2
          data-split="lines"
          className="font-headline-lg text-headline-lg text-text-primary font-bold tracking-tight"
        >
          {TESTIMONIALS_DATA.title}
        </h2>
      </div>

      {/* Featured Hero Testimonial */}
      <div
        data-animate="testimonial-featured"
        className="rounded-xl p-8 md:p-12 bg-surface-card border border-border-subtle hover:border-border-strong mb-10 relative overflow-hidden transition-colors"
      >
        <div
          aria-hidden="true"
          className="absolute -right-6 -bottom-6 w-44 h-44 bg-primary-container/10 blur-[60px] rounded-full pointer-events-none"
        />
        <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between relative z-10">
          <div className="space-y-6 max-w-3xl">
            <div className="flex items-center gap-1 text-secondary-container">
              {Array.from({ length: TESTIMONIALS_DATA.featured.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-secondary-container text-secondary-container"
                />
              ))}
            </div>
            <p
              data-split="lines"
              className="font-headline-md text-headline-md text-text-primary leading-snug font-medium italic"
            >
              {TESTIMONIALS_DATA.featured.quote}
            </p>
            <div>
              <h4 className="font-headline-sm text-headline-sm text-text-primary font-bold">
                {TESTIMONIALS_DATA.featured.author}
              </h4>
              <p className="font-body-sm text-body-sm text-secondary-container">
                {TESTIMONIALS_DATA.featured.role}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials 6-Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TESTIMONIALS_DATA.list.map((item) => (
          <div
            key={item.id}
            data-animate="testimonial-card"
            className="p-6 rounded-xl bg-surface-card border border-border-subtle flex flex-col justify-between hover:border-border-strong hover:bg-surface-card-elevated transition-colors"
          >
            <p className="font-body-md text-body-md text-on-surface mb-6 leading-relaxed">
              {item.quote}
            </p>
            <div className="pt-4 border-t border-border-subtle">
              <span className="font-label-md text-label-md font-bold text-text-primary block">
                {item.author}
              </span>
              <span className="font-body-sm text-body-sm text-text-muted">
                {item.role}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Testimonial 7 (Ian - full-width highlight footer) */}
      <div
        data-animate="testimonial-footer"
        className="mt-6 p-6 rounded-xl bg-surface-card border border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <p className="font-body-md text-body-md text-on-surface italic">
          {TESTIMONIALS_DATA.highlightFooter.quote}
        </p>
        <div className="shrink-0 text-left sm:text-right">
          <span className="font-label-md text-label-md font-bold text-text-primary block">
            {TESTIMONIALS_DATA.highlightFooter.author}
          </span>
          <span className="font-body-sm text-body-sm text-text-muted">
            {TESTIMONIALS_DATA.highlightFooter.role}
          </span>
        </div>
      </div>
    </section>
  );
};
