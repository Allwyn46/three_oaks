export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export interface SocialLink {
  readonly name: string;
  readonly href: string;
  readonly iconName: 'instagram' | 'youtube' | 'linkedin' | 'tiktok';
}

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Work', href: '#works' },
  { label: 'Services', href: '#services' },
  { label: 'Plans', href: '#plans' },
  { label: 'FAQs', href: '#faqs' },
] as const;

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { name: 'Instagram', href: '#', iconName: 'instagram' },
  { name: 'YouTube', href: '#', iconName: 'youtube' },
  { name: 'LinkedIn', href: '#', iconName: 'linkedin' },
  { name: 'TikTok', href: '#', iconName: 'tiktok' },
] as const;
