import React from 'react';
import { TEAM_DATA } from '../../data/team';

export const TeamSection: React.FC = () => {
  return (
    <section className="w-full py-space-xl bg-surface-container-low px-margin-mobile md:px-margin border-y border-surface-variant/30">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div data-animate="section-header" className="text-center mb-space-xl">
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest block mb-space-xs font-semibold">
            {TEAM_DATA.overline}
          </span>
          <h2 className="font-headline-xl text-headline-xl text-on-surface tracking-tight">
            {TEAM_DATA.title}
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-1">
            {TEAM_DATA.subtitle}
          </p>
        </div>

        {/* 3 Developer Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          {TEAM_DATA.members.map((member) => (
            <div
              key={member.id}
              data-animate="team-card"
              className="flex flex-col rounded-lg bg-surface-container-lowest p-space-lg shadow-sm border border-surface-variant/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              {/* Circular Avatar */}
              <div className="w-24 h-24 rounded-full overflow-hidden mb-space-md bg-surface-container ring-2 ring-primary/20 shadow-sm">
                <img
                  src={member.imageUrl}
                  alt={member.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="font-headline-md text-headline-md text-on-surface">
                {member.name}
              </h3>
              <span className="font-label-sm text-label-sm text-primary font-semibold mb-space-sm">
                {member.role}
              </span>

              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {member.quote}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
