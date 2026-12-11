export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface FaqSectionData {
  readonly overline: string;
  readonly title: string;
  readonly subtitle: string;
  readonly customQuestionText: string;
  readonly faqs: readonly FaqItem[];
}

export const FAQS_DATA: FaqSectionData = {
  overline: 'Questions',
  title: 'FAQs',
  subtitle:
    'Everything you need to know about partnering with Synaapse on design, engineering, and retainer execution.',
  customQuestionText: 'Have a custom question?',
  faqs: [
    {
      id: 'full-spectrum',
      question:
        'Do you handle website, e-commerce, CRM, and ERP development together?',
      answer:
        'Yes. Synaapse builds custom websites, scalable e-commerce storefronts, tailored CRM pipelines, and internal ERP systems end-to-end—including CMS setup, API integrations, and deployment.',
    },
    {
      id: 'delivery-process',
      question: 'What’s your process for delivering a project?',
      answer:
        'We operate in transparent 2-week sprints: Discovery & Architecture → Core Build → Integrations & Testing → QA & Launch. You receive continuous progress updates and 48-hour turnarounds.',
    },
    {
      id: 'project-timeline',
      question: 'How long does a typical project take?',
      answer:
        'Standard websites ship within 2 to 4 weeks. Custom e-commerce stores, CRM platforms, and ERP builds typically take 4 to 8 weeks depending on scope complexity.',
    },
    {
      id: 'crm-erp-spreadsheets',
      question: 'Can you replace our existing spreadsheets with a custom CRM or ERP?',
      answer:
        'Yes. We migrate your existing spreadsheet workflows into structured CRM pipelines, inventory/billing modules, and role-based dashboards tailored to how your team operates.',
    },
    {
      id: 'deliverables-ip',
      question: 'What do I get when the project is finished?',
      answer:
        'You receive 100% intellectual property ownership: the full production codebase, database schemas, deployment access, documentation, and team walkthroughs.',
    },
    {
      id: 'mvp-vs-scale',
      question: 'Do you build MVPs or just full-scale products?',
      answer:
        'We specialize in rapid-fire MVPs for startups testing market hypothesis, as well as production-grade enterprise platforms built for hundreds of thousands of users.',
    },
    {
      id: 'post-launch-support',
      question: 'Do you provide post-launch support?',
      answer:
        'Every package includes 14 days of guaranteed bug fixes and post-launch optimization. We also provide ongoing monthly retainer options for product iteration.',
    },
    {
      id: 'retainer-updates',
      question: 'What if I need ongoing updates and changes?',
      answer:
        'You can subscribe to our flexible monthly retainer, which acts as an on-demand senior design and engineering extension of your core team.',
    },
    {
      id: 'payment-refunds',
      question: 'What are your payment and refund policies?',
      answer:
        'We operate on a transparent fixed milestone schedule. Retainers are billed flexibly with pause-or-cancel anytime terms.',
    },
    {
      id: 'web-apps-scope',
      question: 'Do you only work with websites, or do you build web apps too?',
      answer:
        'We build complex interactive web apps, customer portals, dashboards, custom CRM/ERP platforms, and API-driven digital products alongside high-performing company websites.',
    },
  ],
} as const;
