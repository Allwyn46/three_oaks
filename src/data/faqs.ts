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
    'Everything you need to know about partnering with Three Oaks on design, engineering, and retainer execution.',
  customQuestionText: 'Have a custom question?',
  faqs: [
    {
      id: 'full-spectrum',
      question:
        'Do you handle everything from branding to website and e-commerce development?',
      answer:
        'Yes, Three Oaks is a full-spectrum digital studio. We manage brand identity creation, UX architecture, UI design, front-end development, CMS integration, and scalable full-stack e-commerce deployment.',
    },
    {
      id: 'delivery-process',
      question: 'What’s your process for delivering a project?',
      answer:
        'We operate in transparent 2-week sprints: Discovery & Strategy → Wireframes & Copy → High-Fidelity UI Design → Full-Stack Development → QA & Launch. You receive continuous Loom updates and 48-hour turnarounds.',
    },
    {
      id: 'project-timeline',
      question: 'How long does a typical project take?',
      answer:
        'Standard websites and brand identities ship within 2 to 4 weeks. Full custom e-commerce or complex web application builds typically take 4 to 8 weeks depending on scope complexity.',
    },
    {
      id: 'marketing-services',
      question: 'Do you provide marketing services as well?',
      answer:
        'Yes, we run performance marketing, founder personal branding, SEO optimization, and social content strategies tailored to drive measurable pipeline conversion.',
    },
    {
      id: 'deliverables-ip',
      question: 'What do I get when the project is finished?',
      answer:
        'You receive 100% intellectual property ownership: organized Figma master files, production code repository or live site ownership, asset libraries, design system guidelines, and training walkthroughs.',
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
        'We build complex interactive web apps, customer portals, dashboards, SaaS platforms, and API-driven digital products alongside high-converting marketing sites.',
    },
  ],
} as const;
