import React from 'react';
import { CAPABILITY_GROUPS } from '../data/portfolioData';

export const ToolsSection: React.FC = () => {
  return (
    <section id="tools" className="bg-[#EFEAE0] text-[#182C20] py-20 sm:py-24 border-b border-[#182C20]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs text-[#A8335B] tracking-wide">Tools & Capabilities</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#182C20] tracking-[-0.015em]">
            Practical tools across design, marketing, web, and strategy.
          </h2>
          <p className="text-sm sm:text-base text-[#46584D] leading-relaxed">
            A balanced toolkit built for shipping real work — no inflated percentages, just the skills and software I use day to day.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {CAPABILITY_GROUPS.map((group) => (
            <div
              key={group.id}
              className="pt-5 border-t border-[#182C20]/22 space-y-4"
            >
              <div className="space-y-1.5">
                <h3 className="font-display text-xl font-semibold text-[#182C20]">
                  {group.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#46584D] leading-relaxed">
                  {group.description}
                </p>
              </div>

              <ul className="space-y-2 text-sm text-[#182C20]">
                {group.items.map((item) => (
                  <li key={item} className="leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
