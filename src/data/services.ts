export interface ServiceItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface ServicesSectionData {
  readonly title: string;
  readonly services: readonly ServiceItem[];
}

export const SERVICES_DATA: ServicesSectionData = {
  title: 'Services',
  services: [
    {
      id: 'website-development',
      title: 'Website Development',
      description:
        'We build fast, responsive, high-performing websites engineered for clean code, reliability, and business growth.',
    },
    {
      id: 'crm-development',
      title: 'CRM Development',
      description:
        'We engineer custom CRM platforms that organize customer pipelines, automate follow-ups, and replace messy spreadsheets.',
    },
    {
      id: 'erp-development',
      title: 'ERP Development',
      description:
        'We build tailored ERP systems that unify inventory, billing, team operations, and reporting in one central workflow.',
    },
    {
      id: 'ecommerce',
      title: 'E-Commerce',
      description:
        'We develop scalable e-commerce storefronts and backends with smooth checkout flows, inventory sync, and secure payments.',
    },
  ],
} as const;
