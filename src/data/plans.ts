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
      id: 'website-development',
      name: 'Website Development',
      description:
        'For businesses that need a fast, dependable online presence. Includes custom business websites, landing pages, and CMS setup.',
      features: [
        'Custom responsive websites',
        'Landing pages & CMS integration',
        'Mobile-optimized, fast-loading code',
        'Clean technical SEO foundations',
        'Contact & lead capture workflows',
        '2 revision rounds included',
        'Fast comms: 48h update turnaround',
        'One senior team, one point of contact',
      ],
    },
    {
      id: 'ecommerce',
      name: 'E-Commerce',
      description:
        'For stores that need speed, flexibility, and reliable checkout. Covers custom storefronts, product catalogs, and payment integrations.',
      features: [
        'Custom e-commerce storefronts',
        'Product catalog + CMS setup',
        'Secure payment gateway integrations',
        'Cart, checkout & order tracking',
        'Inventory & shipping sync',
        'Mobile-first performance optimization',
        '2 revision rounds included',
        'Ongoing support available on retainer',
      ],
    },
    {
      id: 'crm-erp-development',
      name: 'CRM & ERP Development',
      description:
        'For teams replacing messy spreadsheets with custom internal software. Includes tailored CRM pipelines, ERP modules, and role-based dashboards.',
      features: [
        'Custom CRM pipelines & lead tracking',
        'Tailored ERP inventory & billing modules',
        'Role-based access & staff portals',
        'Automated workflows & notifications',
        'Third-party API & webhook integrations',
        'Data migration from spreadsheets',
        'Real-time operational reporting',
        'Flexible retainers for ongoing updates',
      ],
    },
  ],
} as const;
