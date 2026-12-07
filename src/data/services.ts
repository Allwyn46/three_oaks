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
      id: 'website-design',
      title: 'Website Design',
      description:
        'We craft sleek, conversion-driven websites that balance beauty with usability, leaving visitors engaged and ready to act.',
    },
    {
      id: 'web-app-dev',
      title: 'Web App Development',
      description:
        'We build scalable, high-performance web apps tailored to your needs, blending seamless functionality with intuitive design.',
    },
    {
      id: 'branding',
      title: 'Branding',
      description:
        'We shape distinct brand identities that spark recognition, loyalty, and trust across every customer interaction.',
    },
    {
      id: 'marketing',
      title: 'Marketing',
      description:
        'We design data-driven campaigns that amplify your reach, connect with audiences, and convert attention into results.',
    },
  ],
} as const;
