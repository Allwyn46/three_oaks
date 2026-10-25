export interface TeamMember {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly quote: string;
  readonly imageUrl: string;
  readonly imageAlt: string;
}

export interface TeamSectionData {
  readonly overline: string;
  readonly title: string;
  readonly subtitle: string;
  readonly members: readonly TeamMember[];
}

export const TEAM_DATA: TeamSectionData = {
  overline: 'No Middlemen',
  title: 'Meet the Team',
  subtitle:
    'You talk directly with the three of us — no account managers, no runarounds.',
  members: [
    {
      id: 'david-thorne',
      name: 'David Thorne',
      role: 'Frontend Developer',
      quote:
        '"I make sure every button, page, and animation feels instant and works smoothly on every screen."',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBiTM21AHn1nrzHHtMoFSuF3yLLnQjl0zlnoWbDqzghEEazPDfGG1IwwqYIin_Ot3F0svNleHdrRkqw9NeX87W2pACpeN9wd-yAKZ_yZSx6GAnUiResvXHepqDuTSFFHBWAeTcvfpgvgjoyevVQn3ANTYE2aqbATAxOnikqmLP9KWqIzp38rKusggRGtMg0ZQP-aCxewnZN-LDLXjeIxzcb53hxXf3iwwle-vJI_jeyNfuVPCriT95RPg',
      imageAlt:
        'Warm portrait of David Thorne, a friendly frontend web developer in his early thirties with casual minimal attire, natural studio lighting, soft off-white background.',
    },
    {
      id: 'elena-vance',
      name: 'Elena Vance',
      role: 'UI Designer',
      quote:
        '"I turn your rough ideas into clean, welcoming designs that make your business look world-class."',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAG92ZmshbRDmFUSlhovaXfFo-j0kjq5xOZtZPAqYClhIy01YAzT1Y37l9Ry4C10tEypNRBAFcEP_3X0UBAid2Zbkgb7MdMazEKIay6uzZbAAqecleuH_hIBZsOvkLLDfJNwWmLp7Kfgf4Vtf9_TqP9wcw1HX29M-2zkXIDFGUCF-qxYfetJDLNHCF-h_8taB3F6cfCCKTydwGiC8NFLoTaISUfNQpfPh1EEkiMufHsPTMIBCL0x784aQ',
      imageAlt:
        'Warm portrait of Elena Vance, a thoughtful UI designer with creative aesthetic, modern spectacles, soft neutral lighting, looking warmly at the camera.',
    },
    {
      id: 'marcus-chen',
      name: 'Marcus Chen',
      role: 'Backend Developer',
      quote:
        '"I connect your payments, customer databases, and booking forms so your site works quietly 24/7."',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDW84ur77JQd5mnLyeoTgHWO3fb6By3fcpRZUVl0xmkXJUCzm6usnPKIQnlKGl6unB0P511sw_F6_pETJ1l9mzdrO0AZumN9760ozNJEcJPDjFPSy2Vc_V0IVxn_WeCCCivJoscmQfpUdTxJw0-qkq-WBqaIV-nDA2rA_UNh5wgCT5QZRIUzz6tTNun07x5bivDASEI0mlQ999IL25IQxqq3K7e8cDAXOkAXdAVq9fHTH6LX3tH7sFBZQ',
      imageAlt:
        'Warm portrait of Marcus Chen, a confident backend web developer in a clean dark crewneck, smiling gently in modern architectural studio lighting.',
    },
  ],
} as const;
