import React from "react";
import { HERO_DATA } from "../../data/hero";
import { LiquidGradientBackground } from "../ui/LiquidGradientBackground";
import { BookCallButton } from "../ui/BookCallButton";

export interface HeroSectionProps {
  readonly onBookCallClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookCallClick,
}) => {
  return (
    <section
      id="top"
      className="relative w-full pt-28 md:pt-36 pb-28 md:pb-36 overflow-hidden"
    >
      {/* Animated Liquid Gradient Background (Purple Accent) */}
      <div
        data-hero-scene
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <LiquidGradientBackground
          color1="#000000"
          color2="#7c3aed" // Synaapse studio accent purple
          color3="#000000"
          speed={0.35}
          distortion={0.5}
          swirl={0.8}
          softness={0.6}
          proportion={0.6}
          noiseOpacity={0.16}
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full px-margin-mobile md:px-margin-tablet lg:px-margin">
        <div className="flex flex-col items-center text-center max-w-[940px] mx-auto space-y-space-lg">
          {/* Exclusively built pill badge */}
          {/* <div
            data-animate="hero-badge"
            className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-card/90 backdrop-blur-md border border-primary/30 shadow-[0_0_20px_rgba(124,58,237,0.25)] animate-pulse"
          >
            <span className="text-primary text-label-sm font-label-sm">✦</span>
            <span className="text-on-surface-variant font-label-sm text-label-sm tracking-wide">
              {HERO_DATA.badge}
            </span>
          </div> */}

          {/* Main Headline */}
          <h1
            data-animate="hero-title"
            className="font-display-hero text-display-hero md:text-[88px] sm:text-[48px] md:leading-[1.12] text-text-primary tracking-tight font-medium max-w-[900px] drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]"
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
            <BookCallButton
              onClick={onBookCallClick}
              label={HERO_DATA.primaryCta}
            />
          </div>

          {/* Urgency Micro Banner */}
          {/* <div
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
          </div> */}
        </div>
      </div>
    </section>
  );
};
