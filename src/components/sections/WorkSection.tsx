import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { WORK_DATA, ProjectItem } from '../../data/work';

export interface WorkSectionProps {
  readonly onProjectClick?: (project: ProjectItem) => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({ onProjectClick }) => {
  const getBadgeClass = (style: ProjectItem['tagStyle']) => {
    switch (style) {
      case 'primary':
        return 'bg-primary-container/20 border-primary/40 text-primary';
      case 'cyan':
        return 'bg-secondary-container/15 border-secondary-container/30 text-secondary-fixed';
      case 'neutral':
      default:
        return 'bg-surface-card-elevated border-border-subtle text-on-surface-variant';
    }
  };

  return (
    <section
      id="works"
      className="w-full max-w-[1280px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin py-28"
    >
      {/* Header */}
      <div
        data-animate="section-header"
        className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-space-md"
      >
        <div>
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-primary-container" />
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest font-bold">
              {WORK_DATA.overline}
            </span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-text-primary font-bold">
            {WORK_DATA.title}
          </h2>
        </div>
        <p className="font-body-md text-body-md text-text-muted max-w-md leading-relaxed">
          {WORK_DATA.subtitle}
        </p>
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        {WORK_DATA.projects.map((project) => (
          <article
            key={project.id}
            data-animate="work-card"
            className={`${project.colSpan} group flex flex-col justify-between bg-surface-card rounded-2xl border border-border-subtle hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_36px_rgba(124,58,237,0.22)] overflow-hidden cursor-pointer`}
            onClick={() => onProjectClick?.(project)}
          >
            {/* Image Box */}
            <div className="relative w-full h-[280px] sm:h-[360px] md:h-[400px] overflow-hidden bg-surface-card-elevated">
              <img
                src={project.imageUrl}
                alt={project.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-card via-surface-card/20 to-transparent" />
              <div
                aria-hidden="true"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/80 border border-border-subtle flex items-center justify-center text-text-primary opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2 transition-all backdrop-blur-md"
              >
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 md:p-8 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h3 className="font-headline-md text-headline-md text-text-primary font-bold">
                  {project.title}
                </h3>
                <span
                  className={`font-label-sm text-label-sm px-3.5 py-1 rounded-full border font-semibold ${getBadgeClass(
                    project.tagStyle
                  )}`}
                >
                  {project.tag}
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-text-muted">
                {project.subtitle}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
