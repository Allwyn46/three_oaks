export interface HeroData {
  readonly badge: string;
  readonly headline: string;
  readonly subtext: string;
  readonly primaryCta: string;
  readonly secondaryCta: string;
  readonly urgencyBanner: string;
}

export const HERO_DATA: HeroData = {
  badge: 'Exclusively built for Startups and Agencies',
  headline: 'We use smart copy and expert design to help you grow your business faster.',
  subtext:
    'High-conviction digital products, scalable web apps, and bespoke venture brands engineered by Three Oaks to dominate your market.',
  primaryCta: 'Book A Call',
  secondaryCta: 'See Works',
  urgencyBanner: 'Be quick! The spots are almost gone',
} as const;
