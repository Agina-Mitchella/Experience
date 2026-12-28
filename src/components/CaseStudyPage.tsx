import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Maximize2,
  Monitor,
  Smartphone,
  X,
  ZoomIn,
  ZoomOut,
  Info,
} from 'lucide-react';
import { CaseStudy } from '../types';

interface CaseStudyPageProps {
  study: CaseStudy;
  allStudies: CaseStudy[];
  onBackToWork: () => void;
  onSelectStudy: (study: CaseStudy) => void;
  onGetInTouch: () => void;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({
  study,
  allStudies,
  onBackToWork,
  onSelectStudy,
  onGetInTouch,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [showTech, setShowTech] = useState(false);
  const [emailViewport, setEmailViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [activeFlowId, setActiveFlowId] = useState<string>(
    study.lifecycleFlows?.[0]?.id || ''
  );
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  // Reset local interactive state when switching between case studies
  useEffect(() => {
    setHeroImgFailed(false);
    setShowTech(false);
    setIsLightboxOpen(false);
    setZoom(1);
    setActiveFlowId(study.lifecycleFlows?.[0]?.id || '');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [study.id, study.lifecycleFlows]);

  // Allow ESC to close lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isLightboxOpen]);

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(false);
    }
  };

  const peers = study.isTemplate
    ? allStudies.filter((c) => c.isTemplate)
    : allStudies.filter((c) => !c.isTemplate);
  const currentIdx = peers.findIndex((c) => c.id === study.id);
  const prevStudy = currentIdx > 0 ? peers[currentIdx - 1] : null;
  const nextStudy = currentIdx >= 0 && currentIdx < peers.length - 1 ? peers[currentIdx + 1] : null;

  const activeFlow =
    study.lifecycleFlows?.find((f) => f.id === activeFlowId) || study.lifecycleFlows?.[0];

  const primaryExternalUrl = study.liveUrl || study.projectUrl || study.prototypeUrl || study.figmaUrl;
  const primaryExternalLabel = study.liveUrl || study.projectUrl
    ? 'Visit live site'
    : study.figmaUrl || (study.prototypeUrl && study.prototypeUrl.includes('figma.com'))
    ? 'View Figma prototype'
    : 'View prototype';

  return (
    <article className="bg-[#F7F3EC] text-[#182C20] min-h-screen">
      {/* Top Breadcrumb & Share Strip */}
      <div className="border-b border-[#182C20]/10 bg-[#EFEAE0]/60">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4 text-sm">
          <button
            type="button"
            onClick={onBackToWork}
            className="inline-flex items-center gap-2 text-[#182C20] hover:text-[#A8335B] font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Selected Work</span>
          </button>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#46584D] hover:text-[#182C20] transition-colors cursor-pointer"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-[#1E615B]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Share link copied' : 'Copy share link'}</span>
            </button>

            {!study.isTemplate && primaryExternalUrl && (
              <a
                href={primaryExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#182C20] hover:text-[#A8335B] editorial-underline transition-colors"
              >
                <span>{primaryExternalLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Case Study Header */}
      <header className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-10 space-y-6">
        {/* Quiet Metadata */}
        <p className="text-xs font-mono text-[#46584D] flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className={study.isTemplate ? 'text-[#A8335B] font-semibold' : 'text-[#182C20] font-medium'}>
            {study.relationship || 'Project'}
          </span>
          <span aria-hidden="true">·</span>
          <span>{study.category}</span>
          <span aria-hidden="true">·</span>
          <span>{study.year}</span>
          {study.journeyStages && study.journeyStages.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>{study.journeyStages.join(' → ')}</span>
            </>
          )}
        </p>

        <h1 className="font-display text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.1] font-semibold text-[#182C20] tracking-[-0.02em] max-w-4xl">
          {study.title}
        </h1>

        <p className="text-base sm:text-lg text-[#46584D] leading-relaxed max-w-3xl">
          {study.subtitle}
        </p>

        {/* Quick Skim Summary Grid */}
        <dl className="pt-6 border-t border-[#182C20]/14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div>
            <dt className="font-mono text-xs text-[#46584D] mb-1">Client / Context</dt>
            <dd className="font-medium text-[#182C20]">{study.client}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-[#46584D] mb-1">My role</dt>
            <dd className="font-medium text-[#182C20]">{study.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-[#46584D] mb-1">Relationship</dt>
            <dd className="font-medium text-[#182C20]">{study.relationship || 'Project'}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-[#46584D] mb-1">Status</dt>
            <dd className="font-medium text-[#182C20]">{study.status || study.year}</dd>
          </div>
        </dl>
      </header>

      {/* Honest Asset / Template Notice Banner */}
      {study.assetNotice && (
        <div className="max-w-5xl mx-auto px-5 sm:px-8 pb-8">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#EFEAE0] border border-[#A8335B]/30 flex items-start gap-3 text-sm text-[#182C20]">
            <Info className="w-4 h-4 text-[#A8335B] mt-0.5 shrink-0" />
            <p className="leading-relaxed">{study.assetNotice}</p>
          </div>
        </div>
      )}

      {/* Hero Visual (for standard case studies) */}
      {!study.isTemplate && (
        <figure className="max-w-5xl mx-auto px-5 sm:px-8 pb-12 sm:pb-16">
          <div className="relative rounded-3xl overflow-hidden bg-[#EFEAE0] border border-[#182C20]/12 group">
            {!heroImgFailed ? (
              <img
                src={study.heroImage}
                alt={study.title}
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full max-h-[580px] object-cover object-top"
              />
            ) : (
              <div className="w-full h-72 flex items-center justify-center bg-[#EFEAE0] text-[#46584D] text-sm">
                {study.title} preview image
              </div>
            )}

            {!heroImgFailed && (
              <button
                type="button"
                onClick={() => {
                  setZoom(1);
                  setIsLightboxOpen(true);
                }}
                aria-label="Open full-resolution image view"
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#182C20]/90 hover:bg-[#182C20] text-[#F7F3EC] text-xs font-medium cursor-pointer transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Inspect full image</span>
              </button>
            )}
          </div>
          {study.heroCaption && (
            <figcaption className="mt-3 text-xs text-[#46584D]">{study.heroCaption}</figcaption>
          )}
        </figure>
      )}

      {/* =====================================================================
          SPECIAL TEMPLATE: EMAIL & LIFECYCLE MARKETING LAYOUT
          ===================================================================== */}
      {study.templateType === 'email-lifecycle' && (
        <section className="max-w-5xl mx-auto px-5 sm:px-8 pb-14 space-y-12">
          {/* Campaign Types Covered */}
          {study.emailCampaignTypes && (
            <div className="pt-6 border-t border-[#182C20]/12 space-y-3">
              <h2 className="font-display text-2xl font-semibold text-[#182C20]">
                Campaign formats this layout accommodates
              </h2>
              <p className="text-sm text-[#46584D]">
                {study.emailCampaignTypes.join(' · ')}
              </p>
            </div>
          )}

          {/* Full-Length Email Preview Frame Switcher */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#182C20]">
                  Full-length email preview frame
                </h2>
                <p className="text-sm text-[#46584D]">
                  Swap in exported desktop (600px) and mobile (375px) email PNGs to showcase visual hierarchy, copywriting, and responsive clarity.
                </p>
              </div>
              <div className="inline-flex items-center p-1 rounded-full bg-[#EFEAE0] border border-[#182C20]/12">
                <button
                  type="button"
                  onClick={() => setEmailViewport('desktop')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-full cursor-pointer transition-colors ${
                    emailViewport === 'desktop'
                      ? 'bg-[#182C20] text-[#F7F3EC]'
                      : 'text-[#46584D] hover:text-[#182C20]'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEmailViewport('mobile')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-full cursor-pointer transition-colors ${
                    emailViewport === 'mobile'
                      ? 'bg-[#182C20] text-[#F7F3EC]'
                      : 'text-[#46584D] hover:text-[#182C20]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Mobile</span>
                </button>
              </div>
            </div>

            <div className="bg-[#EFEAE0] border border-[#182C20]/12 rounded-3xl p-6 sm:p-10 flex justify-center">
              <div
                className={`bg-[#F7F3EC] border border-[#182C20]/15 rounded-2xl overflow-hidden transition-all w-full ${
                  emailViewport === 'mobile' ? 'max-w-[340px]' : 'max-w-[600px]'
                }`}
              >
                {/* Mock Inbox Header */}
                <div className="px-5 py-3 border-b border-[#182C20]/10 text-xs space-y-1 bg-white/60">
                  <div className="flex justify-between gap-2 text-[#46584D]">
                    <span>From: [Brand Name]</span>
                    <span className="font-mono">{emailViewport === 'mobile' ? '375px' : '600px'}</span>
                  </div>
                  <p className="font-semibold text-[#182C20]">
                    Subject: [Insert real subject line here]
                  </p>
                  <p className="text-[#46584D]">
                    Preview: [Insert real preview text here]
                  </p>
                </div>

                {/* Email Wireframe Blocks */}
                <div className="p-6 space-y-5 text-center">
                  <div className="h-3 w-24 bg-[#182C20]/15 rounded-full mx-auto" />
                  <div className="aspect-[16/9] rounded-2xl bg-[#EFEAE0] border border-dashed border-[#182C20]/25 flex flex-col items-center justify-center p-4 text-xs text-[#46584D]">
                    <span className="font-medium text-[#182C20]">Hero image / full email export slot</span>
                    <span className="mt-1">Replace with real promotional or lifecycle email asset</span>
                  </div>
                  <div className="space-y-2 max-w-sm mx-auto">
                    <div className="h-4 w-3/4 bg-[#182C20]/12 rounded-full mx-auto" />
                    <div className="h-3 w-full bg-[#182C20]/8 rounded-full" />
                    <div className="h-3 w-5/6 bg-[#182C20]/8 rounded-full mx-auto" />
                  </div>
                  <div className="inline-block px-5 py-2.5 rounded-full bg-[#182C20]/12 text-xs font-medium text-[#182C20]">
                    [Primary CTA Copy]
                  </div>
                  <div className="pt-4 border-t border-[#182C20]/10 grid grid-cols-2 gap-3">
                    <div className="h-20 rounded-2xl bg-[#EFEAE0] border border-dashed border-[#182C20]/20 flex items-center justify-center text-[11px] text-[#46584D]">
                      Content block A
                    </div>
                    <div className="h-20 rounded-2xl bg-[#EFEAE0] border border-dashed border-[#182C20]/20 flex items-center justify-center text-[11px] text-[#46584D]">
                      Content block B
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Lifecycle Flow Diagram */}
          {study.lifecycleFlows && study.lifecycleFlows.length > 0 && (
            <div className="space-y-5 pt-4">
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-semibold text-[#182C20]">
                  Lifecycle automation flow blueprint
                </h2>
                <p className="text-sm text-[#46584D]">
                  Explore the reusable structure for Welcome, Abandoned Cart, Post-Purchase, and Customer Win-Back flows.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 border-b border-[#182C20]/12 pb-3">
                {study.lifecycleFlows.map((flow) => (
                  <button
                    key={flow.id}
                    type="button"
                    onClick={() => setActiveFlowId(flow.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full cursor-pointer transition-colors ${
                      activeFlow?.id === flow.id
                        ? 'bg-[#182C20] text-[#F7F3EC]'
                        : 'text-[#46584D] hover:text-[#182C20] hover:bg-[#182C20]/6'
                    }`}
                  >
                    {flow.name}
                  </button>
                ))}
              </div>

              {activeFlow && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm bg-[#EFEAE0] p-5 rounded-2xl border border-[#182C20]/10">
                    <div>
                      <p className="font-mono text-xs text-[#A8335B] mb-1">Flow objective</p>
                      <p className="text-[#182C20]">{activeFlow.objective}</p>
                    </div>
                    <div>
                      <p className="font-mono text-xs text-[#1E615B] mb-1">Audience & segmentation</p>
                      <p className="text-[#182C20]">{activeFlow.audience}</p>
                    </div>
                  </div>

                  {/* Step Flow Nodes */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {activeFlow.steps.map((step, i) => (
                      <div
                        key={step.id}
                        className="p-5 rounded-2xl bg-[#F7F3EC] border border-[#182C20]/14 flex flex-col justify-between space-y-3"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="text-[#A8335B] font-semibold">
                              0{i + 1} · {step.stepLabel}
                            </span>
                            <span className="text-[#46584D]">{step.delay}</span>
                          </div>
                          <p className="text-xs text-[#46584D]">Trigger: {step.trigger}</p>
                          <p className="text-sm font-medium text-[#182C20]">
                            {step.subjectLinePlaceholder}
                          </p>
                          <p className="text-xs text-[#46584D] leading-relaxed">{step.goal}</p>
                        </div>
                        <div className="pt-3 border-t border-dashed border-[#182C20]/20 text-[11px] font-mono text-[#46584D]">
                          Asset slot: {step.assetSlot}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* =====================================================================
          SPECIAL TEMPLATE: ADVERTISING & CREATIVE CAMPAIGN LAYOUT
          ===================================================================== */}
      {study.templateType === 'ad-creative' && study.adConcepts && (
        <section className="max-w-5xl mx-auto px-5 sm:px-8 pb-14 space-y-8">
          <div className="space-y-1 pt-4 border-t border-[#182C20]/12">
            <h2 className="font-display text-2xl font-semibold text-[#182C20]">
              Static ad creative variations & messaging matrix
            </h2>
            <p className="text-sm text-[#46584D]">
              Replace each draft card below with exported ads, real campaign copy, and approved performance notes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {study.adConcepts.map((ad) => (
              <div
                key={ad.id}
                className="flex flex-col rounded-3xl bg-[#EFEAE0] border border-[#182C20]/12 overflow-hidden"
              >
                {/* Ad Frame Slot */}
                <div className="aspect-[4/5] bg-[#F7F3EC] border-b border-dashed border-[#182C20]/25 p-5 flex flex-col items-center justify-center text-center space-y-2">
                  <span className="font-mono text-[11px] text-[#A8335B]">{ad.format}</span>
                  <p className="text-xs text-[#46584D] max-w-[20ch] leading-relaxed">
                    {ad.visualDirection}
                  </p>
                </div>

                {/* Ad Messaging Breakdown */}
                <div className="p-5 space-y-3 text-xs flex-1 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <h3 className="text-sm font-semibold text-[#182C20]">{ad.angle}</h3>
                    <p className="text-[#46584D]">
                      <strong className="text-[#182C20]">Audience:</strong> {ad.audience}
                    </p>
                    <p className="text-[#46584D]">
                      <strong className="text-[#182C20]">Offer:</strong> {ad.offerPlaceholder}
                    </p>
                    <p className="text-[#46584D]">
                      <strong className="text-[#182C20]">Headline:</strong> {ad.headlinePlaceholder}
                    </p>
                    <p className="text-[#46584D]">
                      <strong className="text-[#182C20]">Primary text:</strong> {ad.primaryTextPlaceholder}
                    </p>
                    <p className="text-[#46584D]">
                      <strong className="text-[#182C20]">CTA:</strong> {ad.ctaLabel}
                    </p>
                  </div>

                  <p className="pt-3 border-t border-[#182C20]/10 font-mono text-[11px] text-[#46584D]">
                    {ad.performanceSlot}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* =====================================================================
          UNIFIED STORYTELLING BODY (EXACT BRIEF ORDER)
          ===================================================================== */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pb-16 space-y-12">
        <div className="border-t border-[#182C20]/14 divide-y divide-[#182C20]/12">
          {/* 1. Overview */}
          <section className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
            <h2 className="md:col-span-4 font-display text-xl sm:text-2xl font-semibold text-[#182C20]">
              01. Project overview & context
            </h2>
            <p className="md:col-span-8 text-sm sm:text-base text-[#46584D] leading-[1.72]">
              {study.overview || study.subtitle}
            </p>
          </section>

          {/* 2. Business objective */}
          <section className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
            <h2 className="md:col-span-4 font-display text-xl sm:text-2xl font-semibold text-[#182C20]">
              02. Business objective
            </h2>
            <p className="md:col-span-8 text-sm sm:text-base text-[#46584D] leading-[1.72]">
              {study.businessObjective || study.problem}
            </p>
          </section>

          {/* 3. Audience & customer problem */}
          <section className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
            <h2 className="md:col-span-4 font-display text-xl sm:text-2xl font-semibold text-[#182C20]">
              03. Audience & customer problem
            </h2>
            <p className="md:col-span-8 text-sm sm:text-base text-[#46584D] leading-[1.72]">
              {study.audienceProblem || study.problem}
            </p>
          </section>

          {/* 4. My role & responsibilities */}
          <section className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
            <h2 className="md:col-span-4 font-display text-xl sm:text-2xl font-semibold text-[#182C20]">
              04. My role & responsibilities
            </h2>
            <ul className="md:col-span-8 space-y-2.5 text-sm sm:text-base text-[#46584D] leading-relaxed">
              {(study.roleDetails && study.roleDetails.length > 0 ? study.roleDetails : [study.role]).map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A8335B] mt-2.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 5. Insights & strategy */}
          <section className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
            <h2 className="md:col-span-4 font-display text-xl sm:text-2xl font-semibold text-[#182C20]">
              05. Insights & strategy
            </h2>
            <ul className="md:col-span-8 space-y-2.5 text-sm sm:text-base text-[#46584D] leading-relaxed">
              {(study.insightsAndStrategy && study.insightsAndStrategy.length > 0
                ? study.insightsAndStrategy
                : [study.userResearch]
              ).map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1E615B] mt-2.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 6. Creative & design execution */}
          <section className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
            <h2 className="md:col-span-4 font-display text-xl sm:text-2xl font-semibold text-[#182C20]">
              06. Creative & design execution
            </h2>
            <ul className="md:col-span-8 space-y-2.5 text-sm sm:text-base text-[#46584D] leading-relaxed">
              {(study.creativeExecution && study.creativeExecution.length > 0
                ? study.creativeExecution
                : study.designHighlights
              ).map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C8523B] mt-2.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 7. Final deliverables */}
          <section className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
            <h2 className="md:col-span-4 font-display text-xl sm:text-2xl font-semibold text-[#182C20]">
              07. Final deliverables
            </h2>
            <ul className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm sm:text-base text-[#182C20]">
              {(study.deliverables && study.deliverables.length > 0
                ? study.deliverables
                : study.tags?.design || []
              ).map((item) => (
                <li key={item} className="border-b border-[#182C20]/8 pb-2">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* 8. Outcomes & learnings */}
          <section className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
            <h2 className="md:col-span-4 font-display text-xl sm:text-2xl font-semibold text-[#182C20]">
              08. Outcomes & learnings
            </h2>
            <div className="md:col-span-8 space-y-6">
              {study.impactMetrics && study.impactMetrics.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {study.impactMetrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-5 rounded-2xl bg-[#EFEAE0] border border-[#182C20]/10 space-y-1"
                    >
                      <p className="font-mono text-2xl font-semibold text-[#182C20]">{m.value}</p>
                      <p className="text-xs font-semibold text-[#182C20]">{m.label}</p>
                      <p className="text-xs text-[#46584D] leading-snug">{m.description}</p>
                    </div>
                  ))}
                </div>
              )}

              <ul className="space-y-2.5 text-sm sm:text-base text-[#46584D] leading-relaxed">
                {(study.outcomesAndLearnings && study.outcomesAndLearnings.length > 0
                  ? study.outcomesAndLearnings
                  : ['Qualitative outcomes only — verified performance metrics are added when available.']
                ).map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#182C20]/50 mt-2.5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Asset Checklist for Unpublished Marketing Templates */}
          {study.isTemplate && study.assetChecklist && study.assetChecklist.length > 0 && (
            <section className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
              <h2 className="md:col-span-4 font-display text-xl sm:text-2xl font-semibold text-[#A8335B]">
                Assets needed to publish
              </h2>
              <ul className="md:col-span-8 space-y-2.5 text-sm text-[#182C20] bg-[#EFEAE0] p-6 rounded-2xl border border-[#182C20]/12">
                {study.assetChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-[#A8335B] mt-0.5">[ ]</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Optional Technical Architecture Subsection */}
          {(study.technicalArchitecture || study.engineeringArchitecture) && (
            <section className="py-8">
              <button
                type="button"
                onClick={() => setShowTech((prev) => !prev)}
                aria-expanded={showTech}
                className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
              >
                <div>
                  <p className="font-mono text-xs text-[#46584D] mb-1">Optional subsection</p>
                  <h2 className="font-display text-xl font-semibold text-[#182C20] group-hover:text-[#A8335B] transition-colors">
                    Technical architecture & implementation notes
                  </h2>
                </div>
                {showTech ? (
                  <ChevronUp className="w-5 h-5 text-[#46584D] shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[#46584D] shrink-0" />
                )}
              </button>

              {showTech && (
                <div className="mt-5 p-6 rounded-2xl bg-[#EFEAE0] border border-[#182C20]/12 space-y-4 text-sm text-[#46584D] leading-relaxed">
                  <p>{study.technicalArchitecture || study.engineeringArchitecture}</p>
                  {study.tags?.engineering && study.tags.engineering.length > 0 && (
                    <p className="font-mono text-xs text-[#182C20]">
                      Stack: {study.tags.engineering.join(' · ')}
                    </p>
                  )}
                </div>
              )}
            </section>
          )}
        </div>

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Adjacent case studies"
          className="pt-8 border-t border-[#182C20]/14 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          {prevStudy ? (
            <button
              type="button"
              onClick={() => onSelectStudy(prevStudy)}
              className="text-left group cursor-pointer space-y-1"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#46584D]">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous
              </span>
              <span className="block font-display text-xl font-semibold text-[#182C20] group-hover:text-[#A8335B] transition-colors">
                {prevStudy.title}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextStudy && (
            <button
              type="button"
              onClick={() => onSelectStudy(nextStudy)}
              className="text-left sm:text-right group cursor-pointer space-y-1"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#46584D]">
                Next <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <span className="block font-display text-xl font-semibold text-[#182C20] group-hover:text-[#A8335B] transition-colors">
                {nextStudy.title}
              </span>
            </button>
          )}
        </nav>

        {/* Quiet Case Study Footer Call-to-Action */}
        <div className="p-8 rounded-3xl bg-[#1A2E22] text-[#F7F3EC] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <h2 className="font-display text-2xl font-semibold">Interested in working together?</h2>
            <p className="text-sm text-[#CBD5CE]">
              I'm open to full-time, freelance, and contract opportunities across growth design, digital experiences, and marketing.
            </p>
          </div>
          <button
            type="button"
            onClick={onGetInTouch}
            className="px-6 py-3 bg-[#D45880] hover:bg-[#BA4269] text-white text-sm font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Get in touch
          </button>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-resolution preview of ${study.title}`}
          className="fixed inset-0 z-[80] bg-[#132219]/95 flex flex-col p-4 sm:p-6"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="flex items-center justify-between gap-4 pb-4 border-b border-white/15 text-[#F7F3EC]"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="font-display text-lg font-semibold">{study.title}</p>
              <p className="text-xs text-[#CBD5CE]">{study.heroCaption || study.client}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, z - 0.25))}
                aria-label="Zoom out"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="font-mono text-xs min-w-[44px] text-center">{Math.round(zoom * 100)}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))}
                aria-label="Zoom in"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close lightbox"
                className="p-2 rounded-full bg-white/15 hover:bg-[#D45880] cursor-pointer ml-2"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            className="flex-1 flex items-center justify-center overflow-auto p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={study.heroImage}
              alt={study.title}
              referrerPolicy="no-referrer"
              style={{ transform: `scale(${zoom})`, transition: 'transform 160ms ease-out' }}
              className="max-h-[82vh] max-w-[92vw] object-contain rounded-2xl origin-center"
            />
          </div>
        </div>
      )}
    </article>
  );
};
