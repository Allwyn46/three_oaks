export interface HeroData {
  readonly badge: string;
  readonly headline: string;
  readonly subtext: string;
  readonly primaryCta: string;
  readonly urgencyBanner: string;
}

export const HERO_DATA: HeroData = {
  badge: "Exclusively built for Startups and Agencies",
  headline: "We design digital experiences that help businesses grow.",
  subtext:
    "Build high-performing websites and custom CRMs & ERPs that replace messy spreadsheets, streamline workflows, and grow your business.",
  primaryCta: "Book A Call",
  urgencyBanner: "Be quick! The spots are almost gone",
} as const;
