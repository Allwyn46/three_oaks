export interface PlanItem {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly features: readonly string[];
}

export interface PlansSectionData {
  readonly title: string;
  readonly plans: readonly PlanItem[];
  readonly ctaText: string;
}

export const PLANS_DATA: PlansSectionData = {
  title: 'Plans',
  ctaText: 'Start your project today',
  plans: [
    {
      id: 'website-branding',
      name: 'Website & Branding',
      description:
        'For launches that need a strong online presence and a clear identity. Includes landing pages, full websites, and complete brand design.',
      features: [
        'Landing pages or full websites',
        'Complete brand identity',
        'Mobile-optimized, fast-loading build',
        'Consistent UI/UX system',
        'Copywriting support for clarity',
        '2 revision rounds included',
        'Fast comms: 48h update turnaround',
        'One senior team, one point of contact',
      ],
    },
    {
      id: 'ecommerce-web-apps',
      name: 'E-Commerce & Web Apps',
      description:
        'For growing businesses that need flexibility, scalability, and custom solutions. Covers e-commerce platforms, MVPs, and full web app development.',
      features: [
        'Custom e-commerce platforms',
        'Product pages + CMS setup',
        'Secure payments and integrations',
        'Quick MVP builds for testing',
        'Scalable web app development',
        'Mobile-first, high-performance design',
        '2 revision rounds included',
        'Ongoing support available on retainer',
      ],
    },
    {
      id: 'marketing-growth',
      name: 'Marketing & Growth',
      description:
        'For teams looking to scale with structure and impact. Includes content marketing, personal branding strategy, and enterprise-level execution.',
      features: [
        'Content marketing strategies',
        'Campaign execution across channels',
        'Personal branding for founders',
        'Fast comms: 48h update turnaround',
        'Engaging social templates and assets',
        'SEO + growth optimization',
        'Monthly reporting and tracking',
        'Flexible retainers for ongoing work',
      ],
    },
  ],
} as const;
