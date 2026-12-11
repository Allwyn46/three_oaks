export interface ServiceOption {
  readonly value: string;
  readonly label: string;
}

export interface CtaSectionData {
  readonly eyebrowCompany: string;
  readonly eyebrowTag: string;
  readonly headline: string;
  readonly subtext: string;
  readonly sessionEyebrow: string;
  readonly formTitle: string;
  readonly formSubtext: string;
  readonly submitLabel: string;
  readonly footerNote: string;
  readonly serviceOptions: readonly ServiceOption[];
}

export const CTA_DATA: CtaSectionData = {
  eyebrowCompany: 'SYNAAPSE BUILDERS',
  eyebrowTag: 'DISCOVERY CALL',
  headline: 'Let’s Meet',
  subtext:
    'Ready to replace messy spreadsheets and launch faster? Book an exploratory 30-minute discovery call directly with Synaapse builders.',
  sessionEyebrow: '30-MINUTE DISCOVERY SESSION',
  formTitle: 'Book A Call',
  formSubtext:
    'Partner directly with Synaapse engineers and builders. Plain English, transparent pricing, and zero sales pressure.',
  submitLabel: 'Schedule Discovery Call',
  footerNote: '48h turnaround comms · 100% intellectual property ownership',
  serviceOptions: [
    { value: 'website-development', label: 'Website Development' },
    { value: 'crm-development', label: 'CRM Development' },
    { value: 'erp-development', label: 'ERP Development' },
    { value: 'ecommerce', label: 'E-Commerce' },
    { value: 'custom', label: 'Custom Full-Stack Build' },
  ],
} as const;
