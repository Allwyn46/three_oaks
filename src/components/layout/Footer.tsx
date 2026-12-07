import React from "react";
import { Camera, PlaySquare, Globe, Video } from "lucide-react";
import { SOCIAL_LINKS } from "../../data/navigation";

export const Footer: React.FC = () => {
  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case "instagram":
        return <Camera className="w-4 h-4" />;
      case "youtube":
        return <PlaySquare className="w-4 h-4" />;
      case "linkedin":
        return <Globe className="w-4 h-4" />;
      case "tiktok":
        return <Video className="w-4 h-4" />;
      default:
        return <Globe className="w-4 h-4" />;
    }
  };

  return (
    <footer className="w-full bg-black border-t border-border-subtle/60 overflow-hidden relative">
      {/* Giant Edge-to-Edge Wordmark Section */}
      <div className="w-full overflow-hidden select-none pointer-events-none pt-12 pb-4 text-center">
        <span className="text-white font-extrabold text-[20vw] leading-[0.82] tracking-tighter lowercase inline-block whitespace-nowrap opacity-95">
          synaapse
        </span>
      </div>

      <div className="w-full px-margin-mobile md:px-margin-tablet lg:px-margin py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-space-lg pb-10 border-b border-white/10">
          <div className="space-y-space-xs">
            <div className="flex items-center gap-space-xs">
              <span className="font-headline-sm text-headline-sm text-text-primary font-bold tracking-tight lowercase">
                synaapse
              </span>
              {/* <span className="w-1.5 h-1.5 rounded-full bg-secondary-container shadow-[0_0_8px_rgba(0,238,252,0.8)]" /> */}
            </div>
            <p className="font-body-sm text-body-sm text-text-muted">
              Engineering high-conviction digital products &amp; venture brands.
            </p>
          </div>

          <div className="flex items-center gap-space-md sm:gap-space-lg">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="w-9 h-9 rounded-lg bg-surface-card flex items-center justify-center text-text-muted hover:text-white hover:bg-surface-card-elevated transition-colors border border-border-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {getSocialIcon(social.iconName)}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-space-md">
          <div className="flex flex-wrap items-center gap-space-md text-text-muted font-body-sm text-body-sm">
            <span>© 2025 Synaapse. All rights reserved.</span>
            <span>•</span>
            <a
              href="#privacy"
              className="hover:text-text-primary transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              className="hover:text-text-primary transition-colors"
            >
              Terms &amp; Conditions
            </a>
          </div>
          <div className="font-body-sm text-body-sm text-text-muted">
            <span>Engineered by </span>
            <span className="text-white font-medium">Synaapse Digital</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
