export interface ProcessStep {
  readonly stepNumber: number;
  readonly title: string;
  readonly description: string;
  readonly numberVariant: 'primary' | 'neutral' | 'secondary';
}

export interface ProcessSectionData {
  readonly overline: string;
  readonly title: string;
  readonly subtitle: string;
  readonly steps: readonly ProcessStep[];
}

export const PROCESS_DATA: ProcessSectionData = {
  overline: 'Simple Process',
  title: 'How It Works',
  subtitle: 'Four simple steps from first chat to finished website.',
  steps: [
    {
      stepNumber: 1,
      title: 'Free call',
      description:
        'We listen to your idea and tell you what is needed. No sales pitch, just honest advice and a fixed price.',
      numberVariant: 'primary',
    },
    {
      stepNumber: 2,
      title: 'Design',
      description:
        'You see how it will look before we write a single line of code. We adjust until you love every screen.',
      numberVariant: 'neutral',
    },
    {
      stepNumber: 3,
      title: 'Build',
      description:
        'We make it work on phones and computers. Super fast, completely secure, and effortless for you to manage.',
      numberVariant: 'neutral',
    },
    {
      stepNumber: 4,
      title: 'Launch',
      description:
        'Your site goes live and we stay to help. We show you how everything works and keep it running smoothly.',
      numberVariant: 'secondary',
    },
  ],
} as const;
