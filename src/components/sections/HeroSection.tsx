import React from "react";
import { ArrowRight, ArrowDownRight } from "lucide-react";
import { HERO_DATA } from "../../data/hero";
import { useLenis } from "../../hooks/useLenis";
import { LiquidGradientBackground } from "../ui/LiquidGradientBackground";

export interface HeroSectionProps {
  readonly onBookCallClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookCallClick,
}) => {
  const { scrollTo } = useLenis();

  return (
    <section
      id="top"
      className="relative w-full pt-28 md:pt-36 pb-28 md:pb-36 overflow-hidden"
    >
      {/* Animated Liquid Gradient Background (Purple Accent) */}
      <LiquidGradientBackground
        color1="#000000"
        color2="#7c3aed" // Three Oaks studio accent purple
        color3="#000000"
        speed={0.35}
        distortion={0.5}
        swirl={0.8}
        softness={0.6}
        proportion={0.6}
        noiseOpacity={0.16}
      />

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <div className="flex flex-col items-center text-center max-w-[940px] mx-auto space-y-space-lg">
          {/* Exclusively built pill badge */}
          <div
            data-animate="hero-badge"
            className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-card/90 backdrop-blur-md border border-primary/30 shadow-[0_0_20px_rgba(124,58,237,0.25)] animate-pulse"
          >
            <span className="text-primary text-label-sm font-label-sm">✦</span>
            <span className="text-on-surface-variant font-label-sm text-label-sm tracking-wide">
              {HERO_DATA.badge}
            </span>
          </div>

          {/* Main Headline */}
          <h1
            data-animate="hero-title"
            className="font-display-hero text-display-hero md:text-[68px] md:leading-[1.12] text-text-primary tracking-tight font-semibold max-w-[900px] drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]"
          >
            {HERO_DATA.headline}
          </h1>

          {/* Subtitle description */}
          <p
            data-animate="hero-subtext"
            className="font-body-lg text-body-lg text-text-muted max-w-[620px] leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]"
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
                scrollTo("#works", { offset: -80 });
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-space-xs bg-surface-card/85 backdrop-blur-md hover:bg-surface-card-elevated text-text-primary border border-border-subtle hover:border-border-strong font-label-md text-label-md px-space-xl py-space-md rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>{HERO_DATA.secondaryCta}</span>
              <ArrowDownRight className="w-4 h-4 text-text-muted" />
            </a>
          </div>

          {/* Urgency Micro Banner */}
          <div
            data-animate="hero-urgency"
            className="flex items-center gap-space-xs pt-space-xs"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-container opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary-container" />
            </span>
            <span className="text-text-muted font-body-sm text-body-sm font-medium">
              {HERO_DATA.urgencyBanner}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
