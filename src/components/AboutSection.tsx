import React, { useState } from 'react';
import { MITCHELLA_INFO, LANGUAGES } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="bg-[#F7F3EC] text-[#182C20] py-20 sm:py-24 border-b border-[#182C20]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Personable Multidisciplinary Bio */}
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs text-[#A8335B] tracking-wide">About Me</p>

            <h2 className="font-display text-3xl sm:text-4xl leading-[1.18] font-semibold text-[#182C20]">
              I'm Mitchella Agina, a multidisciplinary designer working across digital experiences, marketing and technology.
            </h2>

            <div className="space-y-4 text-base text-[#46584D] leading-[1.72] max-w-[62ch]">
              <p>
                My foundation is in UX/UI design, but my work extends beyond interfaces. I bring together visual design, copywriting, customer psychology and technical thinking to create cohesive experiences across the customer journey.
              </p>
              <p>
                I bring an artist's eye to the work, yet I write before I design. Thinking in structure before form is why I lean toward the clearest, simplest system that works rather than the most decorative one — balancing what people genuinely need with what businesses want to achieve.
              </p>
            </div>

            {/* Quiet Personal Details Row (Unboxed) */}
            <div className="pt-6 border-t border-[#182C20]/12 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div className="space-y-1.5">
                <h3 className="font-mono text-xs text-[#182C20] font-medium">Languages</h3>
                <p className="text-[#46584D]">
                  {LANGUAGES.map((l) => `${l.name} (${l.level})`).join(' · ')}
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-mono text-xs text-[#182C20] font-medium">Outside screen work</h3>
                <p className="text-[#46584D]">
                  {MITCHELLA_INFO.hobbies.map((h) => h.label).join(' · ')}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Charming Hand-Drawn Craft Spot Illustration */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <figure className="w-full max-w-md space-y-3">
              <div className="w-full aspect-square rounded-3xl bg-[#F7F3EC] flex items-center justify-center p-2 overflow-hidden">
                {!imgFailed ? (
                  <img
                    src="/images/about-craft.jpg"
                    alt="Hand-drawn illustration of an open sketchbook, ball of yarn with crochet hook, ceramic mug, fountain pen, and botanical stems."
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-contain spot-illust"
                  />
                ) : (
                  <div className="w-full h-full rounded-3xl bg-[#EFEAE0] flex items-center justify-center p-6 text-center text-sm text-[#46584D]">
                    Sketchbook, yarn craft, and writing — Nairobi
                  </div>
                )}
              </div>
              <figcaption className="text-xs text-[#46584D] text-center">
                Writing, sketching, and tactile making keep my visual thinking grounded.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
