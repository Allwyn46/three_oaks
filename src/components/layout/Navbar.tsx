import React, { useState, useEffect } from 'react';
import { User, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../data/navigation';
import { useLenis } from '../../hooks/useLenis';

export interface NavbarProps {
  readonly onBookCallClick: () => void;
  readonly activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onBookCallClick,
  activeSection: propActiveSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentSection, setCurrentSection] = useState<string>('');
  const { scrollTo } = useLenis();

  // Active section is either explicitly controlled or derived from scroll position
  const activeSection = propActiveSection ?? currentSection;

  useEffect(() => {
    const sectionIds = ['works', 'services', 'plans', 'faqs'];

    const checkScrollAndSection = () => {
      const scrollY = window.scrollY;

      // 1. Navbar background appearance: transparent at header, solid on scroll down
      setIsScrolled(scrollY > 20);

      // 2. Active section detection:
      // At the top of page (hero / header), no navigation link is highlighted
      if (scrollY < 120) {
        setCurrentSection('');
        return;
      }

      // If user reaches bottom of page, highlight the last section ('faqs')
      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;

      if (isAtBottom) {
        setCurrentSection('faqs');
        return;
      }

      // Detect which section is currently active in the viewport
      let detected = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            detected = id;
          }
        }
      }

      if (detected) {
        setCurrentSection(detected);
      }
    };

    checkScrollAndSection();
    window.addEventListener('scroll', checkScrollAndSection, { passive: true });
    window.addEventListener('resize', checkScrollAndSection, { passive: true });

    return () => {
      window.removeEventListener('scroll', checkScrollAndSection);
      window.removeEventListener('resize', checkScrollAndSection);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '').toLowerCase();
    setCurrentSection(targetId);
    scrollTo(href, { offset: -80 });
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-out ${
        isScrolled || mobileMenuOpen
          ? 'bg-black/85 backdrop-blur-xl border-b border-border-subtle/50 shadow-[0_4px_30px_rgba(0,0,0,0.6)]'
          : 'bg-transparent border-b border-transparent shadow-none'
      }`}
    >
      <div className="h-20 max-w-[1280px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setCurrentSection('');
            scrollTo('#top', { offset: 0 });
          }}
          className="flex items-center gap-space-xs group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg py-1"
        >
          <span className="font-headline-sm text-headline-sm text-text-primary font-bold tracking-tight group-hover:text-primary transition-colors">
            Three Oaks
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-secondary-container shadow-[0_0_8px_rgba(0,238,252,0.8)]" />
        </a>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-space-lg"
        >
          {NAV_LINKS.map((link) => {
            const targetId = link.href.replace('#', '').toLowerCase();
            const labelKey = link.label.toLowerCase();
            const isActive =
              Boolean(activeSection) &&
              (activeSection.toLowerCase() === targetId ||
                activeSection.toLowerCase() === labelKey);

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-space-md py-space-xs font-label-md text-label-md rounded-lg transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive
                    ? 'bg-primary-container text-text-primary shadow-[0_0_16px_rgba(124,58,237,0.4)] font-medium'
                    : 'text-on-surface-variant hover:text-text-primary hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-space-md">
          <button
            type="button"
            onClick={onBookCallClick}
            className="hidden sm:inline-flex items-center justify-center bg-primary-container hover:bg-inverse-primary text-text-primary font-label-md text-label-md px-space-lg py-space-sm rounded-lg shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:shadow-[0_0_28px_rgba(124,58,237,0.6)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Book A Call
          </button>

          <button
            type="button"
            onClick={onBookCallClick}
            aria-label="Account / Direct Contact"
            className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 text-on-primary hover:scale-105 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <User className="w-4 h-4" />
          </button>

          {/* Mobile hamburger toggle */}
          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-9 h-9 rounded-lg bg-surface-card border border-border-subtle flex items-center justify-center text-text-primary hover:bg-surface-card-elevated transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav"
          className="md:hidden border-b border-border-subtle/70 bg-black/95 backdrop-blur-2xl px-margin-mobile py-space-lg flex flex-col gap-space-sm animate-in fade-in slide-in-from-top-2 duration-200"
        >
          <nav className="flex flex-col gap-space-xs" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const targetId = link.href.replace('#', '').toLowerCase();
              const labelKey = link.label.toLowerCase();
              const isActive =
                Boolean(activeSection) &&
                (activeSection.toLowerCase() === targetId ||
                  activeSection.toLowerCase() === labelKey);

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-space-md py-3 rounded-lg font-label-md text-label-md transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-container text-text-primary shadow-sm font-medium'
                      : 'text-on-surface-variant hover:text-text-primary hover:bg-surface-card'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <div className="pt-space-xs border-t border-border-subtle/50 flex flex-col gap-space-xs">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookCallClick();
              }}
              className="w-full flex items-center justify-center bg-primary-container hover:bg-inverse-primary text-text-primary font-label-md text-label-md py-3 rounded-lg shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-all cursor-pointer"
            >
              Book A Call
            </button>
            <span className="text-center text-text-muted font-body-sm text-[12px] pt-1">
              Be quick! The spots are almost gone
            </span>
          </div>
        </div>
      )}
    </header>
  );
};
