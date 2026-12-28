import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { EXPERTISE_STAGES } from '../data/portfolioData';

export const ExpertiseSection: React.FC = () => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="expertise" className="bg-[#EFEAE0] text-[#182C20] py-20 sm:py-24 border-b border-[#182C20]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-14">
        {/* Heading */}
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs text-[#A8335B] tracking-wide">Expertise & Customer Journey</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#182C20] tracking-[-0.015em]">
            One connected journey, not disconnected services.
          </h2>
          <p className="text-sm sm:text-base text-[#46584D] leading-relaxed">
            Whether I am shaping an ad creative, designing an e-commerce page, or writing a Klaviyo flow, every piece is meant to carry the customer smoothly from curiosity to trust and repeat engagement.
          </p>
        </div>

        {/* 3 Connected Journey Stages */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8">
          {EXPERTISE_STAGES.map((stage, idx) => (
            <div key={stage.id} className="flex flex-col space-y-6 relative">
              {/* Hand-Drawn Spot Illustration */}
              <div className="relative w-full aspect-[4/3] rounded-3xl bg-[#F7F3EC] border border-[#182C20]/10 overflow-hidden flex items-center justify-center p-3">
                {!failedImages[stage.id] ? (
                  <img
                    src={stage.illustration}
                    alt={stage.illustrationAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [stage.id]: true }))
                    }
                    className="w-full h-full object-contain spot-illust"
                  />
                ) : (
                  <span className="font-display text-3xl text-[#182C20]/30">{stage.title}</span>
                )}
              </div>

              {/* Stage Copy */}
              <div className="space-y-3 flex-1 flex flex-col">
                <div className="flex items-center justify-between border-b border-[#182C20]/14 pb-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-medium" style={{ color: stage.accentColor }}>
                      {stage.step}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[#182C20]">
                      {stage.title}
                    </h3>
                  </div>
                  {idx < EXPERTISE_STAGES.length - 1 && (
                    <ArrowRight
                      className="hidden lg:block w-4 h-4 text-[#182C20]/35"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <p className="text-sm text-[#46584D] leading-relaxed">
                  {stage.summary}
                </p>

                <ul className="pt-2 space-y-2 text-sm text-[#182C20]">
                  {stage.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2.5 border-b border-[#182C20]/6 pb-2 last:border-b-0"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: stage.accentColor }}
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Quiet Connecting Statement */}
        <div className="pt-8 border-t border-[#182C20]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="font-display italic text-xl sm:text-2xl text-[#182C20]">
            Design is my foundation. Growth is my purpose.
          </p>
          <p className="text-xs sm:text-sm text-[#46584D]">
            Hands-on execution across acquisition, UX, and retention.
          </p>
        </div>
      </div>
    </section>
  );
};
