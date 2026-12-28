import React, { useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { MITCHELLA_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  onExploreWork: () => void;
  onGetInTouch: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreWork, onGetInTouch }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="top" className="bg-[#F7F3EC] text-[#182C20] pt-12 pb-16 sm:pt-20 sm:pb-20 border-b border-[#182C20]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Main Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Clear 5-Second Positioning */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <p className="font-mono text-xs sm:text-[13px] tracking-wide text-[#A8335B] font-medium">
              {MITCHELLA_INFO.title}
            </p>

            <h1 className="font-display text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.08] tracking-[-0.02em] text-[#182C20] font-semibold">
              {MITCHELLA_INFO.headline}
            </h1>

            <p className="text-base sm:text-[17px] leading-[1.68] text-[#46584D] max-w-[58ch]">
              {MITCHELLA_INFO.tagline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#182C20] hover:bg-[#A8335B] text-[#F7F3EC] text-sm font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore my work</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onGetInTouch}
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#182C20]/25 hover:border-[#182C20] text-[#182C20] text-sm font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Get in touch</span>
              </button>
            </div>

            {/* Quiet Location & Availability Line */}
            <div className="pt-4 border-t border-[#182C20]/10 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] text-[#46584D]">
              <span className="font-medium text-[#182C20]">{MITCHELLA_INFO.name}</span>
              <span aria-hidden="true">·</span>
              <span>{MITCHELLA_INFO.location}</span>
              <span aria-hidden="true">·</span>
              <span>{MITCHELLA_INFO.availability}</span>
            </div>
          </div>

          {/* Right Column: Authentic Editorial Portrait */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="w-full h-full flex flex-col">
              <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:flex-1 lg:min-h-[460px] rounded-3xl overflow-hidden bg-[#E9E2D4]">
                {!imgFailed ? (
                  <img
                    src="/images/mitchella-portrait.jpg"
                    alt="Portrait of Mitchella Agina in Nairobi, Kenya"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#1A2E22] text-[#F7F3EC]">
                    <span className="font-display text-3xl font-semibold">MA</span>
                    <span className="text-sm text-[#CBD5CE] mt-2">{MITCHELLA_INFO.name}</span>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 text-xs text-[#46584D] flex items-center justify-between gap-2">
                <span>Nairobi, Kenya</span>
                <span>EAT (UTC+3)</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width Customer Journey Anchor Strip */}
        <div className="pt-8 border-t border-[#182C20]/12 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-xs text-[#A8335B]">01</p>
              <h2 className="font-display text-xl font-semibold text-[#182C20]">Attract</h2>
              <p className="text-sm text-[#46584D] leading-relaxed">
                Ad creative, campaign messaging, and clear first impressions.
              </p>
            </div>
            <ArrowRight className="hidden md:block w-4 h-4 text-[#182C20]/35 mt-6 shrink-0" aria-hidden="true" />
          </div>

          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-xs text-[#1E615B]">02</p>
              <h2 className="font-display text-xl font-semibold text-[#182C20]">Convert</h2>
              <p className="text-sm text-[#46584D] leading-relaxed">
                Websites, e-commerce, product UX, and responsive builds.
              </p>
            </div>
            <ArrowRight className="hidden md:block w-4 h-4 text-[#182C20]/35 mt-6 shrink-0" aria-hidden="true" />
          </div>

          <div className="space-y-1">
            <p className="font-mono text-xs text-[#A8335B]">03</p>
            <h2 className="font-display text-xl font-semibold text-[#182C20]">Retain</h2>
            <p className="text-sm text-[#46584D] leading-relaxed">
              Email marketing, Klaviyo flows, copywriting, and lifecycle care.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
