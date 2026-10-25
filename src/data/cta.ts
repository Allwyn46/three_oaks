export interface TrustMetric {
  readonly value: string;
  readonly label: string;
  readonly isHighlight?: boolean;
}

export interface CtaSectionData {
  readonly urgencyBanner: string;
  readonly headline: string;
  readonly subtext: string;
  readonly primaryCta: string;
  readonly metrics: readonly TrustMetric[];
}

export const CTA_DATA: CtaSectionData = {
  urgencyBanner: 'Be quick! The spots are almost gone',
  headline: 'Let’s Meet!',
  subtext:
    'Ready to build an unfair visual and technical advantage? Book an exploratory 30-minute discovery call directly with Three Oaks partners.',
  primaryCta: 'Book A Call',
  metrics: [
    { value: '48h', label: 'Turnaround Comms' },
    { value: '100%', label: 'Code & File Ownership' },
    { value: '15+', label: 'Venture Brands Built' },
    { value: '5.0 ★', label: 'Client Rating', isHighlight: true },
  ],
} as const;
