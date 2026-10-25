export interface TestimonialItem {
  readonly id: string;
  readonly quote: string;
  readonly author: string;
  readonly role: string;
}

export interface FeaturedTestimonial {
  readonly quote: string;
  readonly author: string;
  readonly role: string;
  readonly rating: number;
}

export interface TestimonialsSectionData {
  readonly overline: string;
  readonly title: string;
  readonly featured: FeaturedTestimonial;
  readonly list: readonly TestimonialItem[];
  readonly highlightFooter: TestimonialItem;
}

export const TESTIMONIALS_DATA: TestimonialsSectionData = {
  overline: 'Client Feedback',
  title: 'Testimonials',
  featured: {
    quote:
      '“Working with Three Oaks was a smooth experience. They built our new website for Spain Academy with a modern design and clear structure that truly represents us. The site looks professional and has already started bringing in more inquiries.”',
    author: 'Suhair Rahman',
    role: 'Founder at Spain Academy',
    rating: 5,
  },
  list: [
    {
      id: 'praneeth',
      quote:
        '“The Three Oaks team took our vision and turned it into a beautifully crafted, highly functional website.”',
      author: 'Praneeth',
      role: 'Founder at Nexchain AI',
    },
    {
      id: 'varshith',
      quote:
        '“From design to launch, Three Oaks made the entire process seamless. Our website now truly reflects our brand’s identity.”',
      author: 'Varshith Merugu',
      role: 'Co-founder at Wassup Media',
    },
    {
      id: 'khushi',
      quote:
        '“Three Oaks revamped our e-commerce store, and sales have never been better. The site is now faster and more user-friendly.”',
      author: 'Khushi',
      role: 'CEO at Khushiva',
    },
    {
      id: 'ruby',
      quote:
        '“Our e-commerce platform now runs smoother and faster than ever. Three Oaks’ expertise made a real difference.”',
      author: 'Ruby Liza',
      role: 'Design Director',
    },
    {
      id: 'francesco',
      quote:
        '“I really enjoyed working with Three Oaks, and the project ultimately turned out well. The team is very hard-working and professional, and everything was completed as promised.”',
      author: 'Francesco',
      role: 'Founder at Tremik',
    },
    {
      id: 'aparna',
      quote:
        '“Working with Three Oaks has been an absolute game-changer. Their approach to web design is not just about aesthetics—it’s about creating high-performing, conversion-driven websites.”',
      author: 'Aparna Parida',
      role: 'Graphic Designer',
    },
  ],
  highlightFooter: {
    id: 'ian',
    quote:
      '“My website was slow and clunky—Three Oaks fixed everything. Now it looks amazing and works like a dream.”',
    author: 'Ian',
    role: 'Graphic Designer',
  },
} as const;
