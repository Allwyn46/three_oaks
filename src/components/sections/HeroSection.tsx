import React from 'react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { HERO_DATA } from '../../data/hero';
import { useLenis } from '../../hooks/useLenis';

export interface HeroSectionProps {
  readonly onBookCallClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onBookCallClick }) => {
  const { scrollTo } = useLenis();

  return (
    <section
      id="top"
      className="relative w-full max-w-[1280px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin pt-space-xl pb-24 overflow-hidden"
    >
      {/* Ambient Violet/Cyan Diffuse Radiance Behind Hero */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[340px] bg-primary-container/20 blur-[130px] rounded-full pointer-events-none -z-10"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/3 w-[300px] h-[220px] bg-secondary-container/10 blur-[110px] rounded-full pointer-events-none -z-10"
      />

      <div className="flex flex-col items-center text-center max-w-[940px] mx-auto space-y-space-lg">
        {/* Exclusively built pill badge */}
        <div
          data-animate="hero-badge"
          className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-card border border-border-subtle shadow-[0_0_15px_rgba(124,58,237,0.15)] animate-pulse"
        >
          <span className="text-secondary-fixed-dim text-label-sm font-label-sm">✦</span>
          <span className="text-on-surface-variant font-label-sm text-label-sm tracking-wide">
            {HERO_DATA.badge}
          </span>
        </div>

        {/* Main Headline */}
        <h1
          data-animate="hero-title"
          className="font-display-hero text-display-hero md:text-[68px] md:leading-[1.12] text-text-primary tracking-tight font-extrabold max-w-[900px]"
        >
          {HERO_DATA.headline}
        </h1>

        {/* Subtitle description */}
        <p
          data-animate="hero-subtext"
          className="font-body-lg text-body-lg text-text-muted max-w-[620px] leading-relaxed"
        >
          {HERO_DATA.subtext}
        </p>

        {/* CTA Buttons */}
        <div
          data-animate="hero-buttons"
          className="flex flex-col sm:flex-row items-center justify-center gap-space-md pt-space-sm w-full"
        >
          <button
            type="button"
            onClick={onBookCallClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-space-xs bg-primary-container hover:bg-inverse-primary text-text-primary font-label-md text-label-md px-space-xl py-space-md rounded-lg shadow-[0_0_24px_rgba(124,58,237,0.45)] hover:shadow-[0_0_36px_rgba(124,58,237,0.7)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>{HERO_DATA.primaryCta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="#works"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#works', { offset: -80 });
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-space-xs bg-surface-card hover:bg-surface-card-elevated text-text-primary border border-border-subtle hover:border-border-strong font-label-md text-label-md px-space-xl py-space-md rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>{HERO_DATA.secondaryCta}</span>
            <ArrowDownRight className="w-4 h-4 text-text-muted" />
          </a>
        </div>

        {/* Urgency Micro Banner */}
        <div data-animate="hero-urgency" className="flex items-center gap-space-xs pt-space-xs">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-container opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary-container" />
          </span>
          <span className="text-text-muted font-body-sm text-body-sm font-medium">
            {HERO_DATA.urgencyBanner}
          </span>
        </div>
      </div>
    </section>
  );
};
