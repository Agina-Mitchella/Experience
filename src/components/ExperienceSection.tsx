import React from 'react';
import { TIMELINE_ITEMS, EDUCATION_ITEMS } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="bg-[#1A2E22] text-[#F7F3EC] py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Experience Ledger */}
        <div className="space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs text-[#F29AB6] tracking-wide">Professional Experience</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F7F3EC] tracking-[-0.015em]">
              Hands-on roles across product, fintech, AI, and email marketing.
            </h2>
            <p className="text-sm sm:text-base text-[#CBD5CE] leading-relaxed">
              Practical early-to-mid-career experience spanning employed roles, contract engagements, and cross-functional collaboration.
            </p>
          </div>

          <div className="border-t border-[#F7F3EC]/16 divide-y divide-[#F7F3EC]/14">
            {TIMELINE_ITEMS.map((item) => (
              <article
                key={item.id}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
              >
                {/* Period & Context */}
                <div className="lg:col-span-3 space-y-1">
                  <p className="font-mono text-xs text-[#F29AB6]">{item.year}</p>
                  {item.engagementType && (
                    <p className="text-xs text-[#CBD5CE]">{item.engagementType}</p>
                  )}
                </div>

                {/* Role & Organization */}
                <div className="lg:col-span-4 space-y-1">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F7F3EC]">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-[#CBD5CE]">{item.organization}</p>
                </div>

                {/* Summary & Verified Highlights */}
                <div className="lg:col-span-5 space-y-3">
                  <p className="text-sm text-[#E5ECE7] leading-relaxed">{item.description}</p>
                  <ul className="space-y-1.5 text-sm text-[#CBD5CE]">
                    {item.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F29AB6] mt-2 shrink-0" aria-hidden="true" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Education & Certifications */}
        <div className="pt-12 border-t border-[#F7F3EC]/16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2">
            <p className="font-mono text-xs text-[#F29AB6] tracking-wide">Education & Certifications</p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F7F3EC]">
              Grounded in design, analytics, and code.
            </h3>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#F7F3EC]/12 border-t lg:border-t-0 border-[#F7F3EC]/12">
            {EDUCATION_ITEMS.map((edu) => (
              <div
                key={edu.id}
                className="py-4 first:pt-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
              >
                <div className="space-y-1 max-w-xl">
                  <h4 className="text-sm sm:text-base font-semibold text-[#F7F3EC]">
                    {edu.degree}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#CBD5CE] leading-relaxed">
                    {edu.description}
                  </p>
                </div>
                <p className="text-xs font-mono text-[#F29AB6] whitespace-nowrap shrink-0">
                  {edu.institution} · {edu.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
