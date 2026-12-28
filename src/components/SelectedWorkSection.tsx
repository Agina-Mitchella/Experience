import React, { useState } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { CaseStudy, ProjectCategory } from '../types';
import { PROJECT_CATEGORIES } from '../data/portfolioData';

interface SelectedWorkSectionProps {
  caseStudies: CaseStudy[];
  onOpenCaseStudy: (study: CaseStudy) => void;
}

const ProjectImage: React.FC<{ src: string; alt: string; position?: string; isTemplate?: boolean }> = ({
  src,
  alt,
  position = 'top',
  isTemplate = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#EFEAE0] text-[#182C20] p-6 text-center">
        <span className="font-display text-lg">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.02] ${
        isTemplate
          ? 'object-contain p-4 bg-[#F7F3EC] spot-illust'
          : `object-cover ${
              position === 'center' ? 'object-center' : position === 'bottom' ? 'object-bottom' : 'object-top'
            }`
      }`}
    />
  );
};

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({
  caseStudies,
  onOpenCaseStudy,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Work');

  const publishedStudies = caseStudies.filter((cs) => !cs.isTemplate);
  const templateStudies = caseStudies.filter((cs) => cs.isTemplate);

  const visibleStudies = (() => {
    if (activeCategory === 'All Work') {
      return publishedStudies;
    }
    if (activeCategory === 'Email & Lifecycle' || activeCategory === 'Advertising & Creative') {
      return templateStudies.filter((cs) => cs.category === activeCategory);
    }
    return publishedStudies.filter((cs) => cs.category === activeCategory);
  })();

  const isShowingMarketingTemplates =
    activeCategory === 'Email & Lifecycle' || activeCategory === 'Advertising & Creative';

  return (
    <section id="work" className="bg-[#F7F3EC] text-[#182C20] py-20 sm:py-24 border-b border-[#182C20]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Header & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs text-[#A8335B] tracking-wide">Selected Work</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#182C20] tracking-[-0.015em]">
              Projects across commerce, product, and the customer journey.
            </h2>
            <p className="text-sm sm:text-base text-[#46584D] leading-relaxed">
              Each case study clearly distinguishes between client work, employment, and founder-led builds — with honest outcomes and shareable URLs.
            </p>
          </div>
        </div>

        {/* Interactive Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap items-center gap-2 border-b border-[#182C20]/12 pb-4"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#182C20] text-[#F7F3EC]'
                    : 'text-[#46584D] hover:text-[#182C20] hover:bg-[#182C20]/6'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Honest notice when viewing marketing template categories */}
        {isShowingMarketingTemplates && (
          <div className="p-5 sm:p-6 rounded-2xl bg-[#EFEAE0] border border-[#182C20]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <p className="text-sm font-semibold text-[#182C20]">
                Authentic {activeCategory.toLowerCase()} assets are being prepared for publication.
              </p>
              <p className="text-sm text-[#46584D] leading-relaxed">
                Rather than inventing mock client campaigns or results, I have built a reusable unpublished case study template below — ready for real screenshots, copy, and approved metrics.
              </p>
            </div>
          </div>
        )}

        {/* Project Grid */}
        <div
          className={`grid gap-x-8 gap-y-12 ${
            visibleStudies.length === 1
              ? 'grid-cols-1 max-w-3xl'
              : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {visibleStudies.map((study, index) => {
            const isFirstFeature = activeCategory === 'All Work' && index === 0;
            const slug = study.slug || study.id;
            const disciplinesText = (study.disciplines || study.tags?.design || []).slice(0, 4).join(' · ');

            return (
              <article
                key={study.id}
                className={`group flex flex-col ${
                  isFirstFeature ? 'md:col-span-2 md:grid md:grid-cols-12 md:gap-8 md:items-center pb-8 border-b border-[#182C20]/12' : ''
                }`}
              >
                {/* Project Visual */}
                <a
                  href={`/work/${slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenCaseStudy(study);
                  }}
                  className={`block w-full overflow-hidden rounded-3xl bg-[#EFEAE0] border border-[#182C20]/10 ${
                    isFirstFeature ? 'md:col-span-7 aspect-[16/10]' : 'aspect-[16/10] mb-5'
                  }`}
                >
                  <ProjectImage
                    src={study.heroImage}
                    alt={study.title}
                    position={study.imagePosition}
                    isTemplate={study.isTemplate}
                  />
                </a>

                {/* Project Editorial Details */}
                <div className={`space-y-3 flex flex-col ${isFirstFeature ? 'md:col-span-5 mt-5 md:mt-0' : 'flex-1'}`}>
                  {/* Quiet Unboxed Metadata */}
                  <p className="text-xs text-[#46584D] flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className={study.isTemplate ? 'text-[#A8335B] font-medium' : 'text-[#182C20] font-medium'}>
                      {study.relationship || 'Project'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{study.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{study.year}</span>
                  </p>

                  {/* Title */}
                  <h3 className="font-display text-2xl sm:text-[1.75rem] leading-tight font-semibold text-[#182C20] group-hover:text-[#A8335B] transition-colors">
                    <a
                      href={`/work/${slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenCaseStudy(study);
                      }}
                    >
                      {study.title}
                    </a>
                  </h3>

                  {/* Concise Objective */}
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#46584D]">
                    {study.summaryObjective || study.subtitle}
                  </p>

                  {/* Unboxed Disciplines */}
                  {disciplinesText && (
                    <p className="text-xs text-[#46584D]/90 pt-1">
                      {disciplinesText}
                    </p>
                  )}

                  {/* Clear Case Study Link */}
                  <div className="pt-3 flex flex-wrap items-center gap-5">
                    <a
                      href={`/work/${slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenCaseStudy(study);
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#182C20] hover:text-[#A8335B] editorial-underline transition-colors"
                    >
                      <span>{study.isTemplate ? 'Preview unpublished template' : 'Read case study'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    {!study.isTemplate && study.liveUrl && (
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[#46584D] hover:text-[#182C20] editorial-underline transition-colors"
                      >
                        Visit site
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Quiet Link Strip to Unpublished Marketing Case Study Templates */}
        {activeCategory === 'All Work' && templateStudies.length > 0 && (
          <div className="pt-10 border-t border-[#182C20]/12 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-4 space-y-1">
              <p className="font-mono text-xs text-[#A8335B]">Marketing Templates (Unpublished Drafts)</p>
              <p className="text-sm text-[#46584D] leading-relaxed">
                Reusable layouts prepared for email lifecycle and paid ad creative case studies — no fabricated campaigns or results.
              </p>
            </div>
            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {templateStudies.map((tpl) => {
                const slug = tpl.slug || tpl.id;
                return (
                  <a
                    key={tpl.id}
                    href={`/work/${slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenCaseStudy(tpl);
                    }}
                    className="p-5 rounded-2xl bg-[#EFEAE0] hover:bg-[#E7E0D3] border border-[#182C20]/10 transition-colors flex items-start justify-between gap-3 group"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-mono text-[#A8335B] flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5" />
                        <span>{tpl.category}</span>
                      </p>
                      <h4 className="text-sm font-semibold text-[#182C20] group-hover:text-[#A8335B] transition-colors">
                        {tpl.title}
                      </h4>
                      <p className="text-xs text-[#46584D]">View structure & asset checklist</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#182C20]/50 group-hover:text-[#A8335B] shrink-0 mt-1" />
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
