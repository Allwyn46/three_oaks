export interface ProjectItem {
  readonly id: string;
  readonly title: string;
  readonly tag: string;
  readonly tagStyle: 'primary' | 'cyan' | 'neutral';
  readonly subtitle: string;
  readonly colSpan: string;
  readonly imageUrl: string;
  readonly imageAlt: string;
}

export interface WorkSectionData {
  readonly overline: string;
  readonly title: string;
  readonly subtitle: string;
  readonly projects: readonly ProjectItem[];
}

export const WORK_DATA: WorkSectionData = {
  overline: 'Portfolio',
  title: 'Works',
  subtitle:
    'Curated high-impact client projects engineered by Three Oaks with visual precision and measurable business conversion.',
  projects: [
    {
      id: 'three-oaks-studio',
      title: 'Three Oaks Studio',
      tag: 'Featured',
      tagStyle: 'primary',
      subtitle: 'Web Design • Creative Engineering • Venture Branding',
      colSpan: 'md:col-span-7',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDhUQD1rYRUSJwz2twJyHYePR9RSFkdddRaLMGwAQeIca2N6yLog2dWf2fn84m5lngoflh3lTNiuZx8IbSSsBdg_9bBYyXC_O7r_WxGK1W5ok777oAvkx4F7HIOHibwA1NPYeVwqFJ9mvUx0rfCGndX93tqRW-HP2G29ecphyDSE2tH_egafJSnxr8UZ4-2l-8y1BBSEYAAmfU3UnA3Sw-BuLQA14Q1UjQJtyRR3RqI19YJvzg-7fzfHw',
      imageAlt:
        'High precision dark mode UI dashboard mockup on laptop screen with electric violet and cyan neon interfaces glowing against dark minimalist concrete studio background.',
    },
    {
      id: 'limbo',
      title: 'Limbo',
      tag: 'Brand Identity',
      tagStyle: 'cyan',
      subtitle: 'Branding Identity • Web Design',
      colSpan: 'md:col-span-5',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuB_MaVsiGwjqLIY9_TUDKuBmjL2czwFWI0rmE7KtRBtSUo-QsnnpLA9oIhHWq8DQhGioy8a943BdIdb2btp8RtVGECWGsTTyb4QfRosf8AtrukQ2lNkvEbwLV6JDorp_QiYmrL_Z2D7UercNPn1PHS19GuLDtlGlv_YTtJFMrLCy6mhrYn6proVuB0xPDf1962s5Q97UVD6WEKwBkEQL_Tj-DwR7SOs7BEmSpniZ7UdOd24NO9Dsac3Cg',
      imageAlt:
        'Futuristic digital brand identity presentation on frosted acrylic slabs with luminescent cyan line work and clean neo-brutalist typography.',
    },
    {
      id: 'be-fresh',
      title: 'Be Fresh',
      tag: 'Strategy',
      tagStyle: 'neutral',
      subtitle: 'Strategy • Web Design • Design System',
      colSpan: 'md:col-span-5',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBAGxuGhC-kp5EWKIkg1RNtkChl9kNtM4YXuLkRAsEvoWZb1dTO9vh3AhWne2mVFJ9_kYhlxviFvuNoo_SYkfymMSThjYZfw6F_Wao0IhHhEODsmf_d5vXTsJhsPpxWT9BcH_g8auXGOBqoUNSf1LW7bIA92RrZ6EAaS50fq3pdTuPk9Z_gUcPo1SqlVmGiSb1NdU_HsZqBn508vZcp7KdX7xPDaqHpLPMPriBMit7lvQJJe9jPtz2Mpg',
      imageAlt:
        'Modern mobile app e-commerce interface screen showcase with vibrant product cards, sleek typography, clean dark mode layout and crisp micro-interactions.',
    },
    {
      id: 'gray',
      title: 'Gray',
      tag: 'Direction',
      tagStyle: 'neutral',
      subtitle: 'Art Direction • Product Design • Motion',
      colSpan: 'md:col-span-7',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAESEO1CI5ny5Q_15F0FvUmuf7RHSVLCLAd2T8I5Avqv6CqPF-nJeKQhSd4kzdIxdhzAIjMR6mwTKl5nlWMRi7WKxVFF1txQyChBYkVq4ROxWdHDu0-QFTUhUH61ZZu-mdBWH2xX9Sj33eOji7sggrkN2cleJBCFn21nm49b8juq1MBgd73ZHoFmvL9YMufUd8TCVKeMZJ72ykL_cqKOW0an_9LBGgW9hXFlRF7S7L4C2I4fj67p9ihYg',
      imageAlt:
        'Editorial product design catalog in monochromatic slate and deep obsidian with metallic chrome hardware accents and ultra-clean studio lighting.',
    },
  ],
} as const;
