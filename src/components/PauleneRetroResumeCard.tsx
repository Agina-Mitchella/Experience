import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, Paperclip, ExternalLink, Download, Sparkles } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioContext';
import { MITCHELLA_INFO, EDUCATION_ITEMS, LANGUAGES, TIMELINE_ITEMS } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';

interface PauleneRetroResumeCardProps {
  onOpenBooking?: () => void;
  className?: string;
  isPrintMode?: boolean;
}

export const PauleneRetroResumeCard: React.FC<PauleneRetroResumeCardProps> = ({
  onOpenBooking,
  className = "",
  isPrintMode = false,
}) => {
  const { data } = usePortfolioData();
  const headerData = data.header || {};
  const aboutData = data.about || {};
  const educationList = (data.education && data.education.length > 0) ? data.education : EDUCATION_ITEMS;
  const languagesList = (data.languages && data.languages.length > 0) ? data.languages : LANGUAGES;
  const experienceList = (data.experience && data.experience.length > 0) ? data.experience : TIMELINE_ITEMS;
  const hobbiesList = (data.hobbies && data.hobbies.length > 0) ? data.hobbies : MITCHELLA_INFO.hobbies;
  const skillCategories = data.skills || [];

  // Flatten skills for display pills
  const allSkills = skillCategories.flatMap(c => {
    if (Array.isArray(c.tags)) return c.tags;
    if (Array.isArray(c.skills)) return c.skills;
    if (typeof c.tags === 'string') return c.tags.split(',').map((s: string) => s.trim()).filter(Boolean);
    if (typeof c.skills === 'string') return c.skills.split(',').map((s: string) => s.trim()).filter(Boolean);
    return [];
  });
  const displaySkills = allSkills.length > 0 ? allSkills.slice(0, 10) : [
    'Layout Design', 'Branding', 'UI Design', 'Design Systems', 
    'React 19 & TypeScript', 'Tailwind CSS', 'Micro-Animations', 'User Research', 'CRO Funnels'
  ];

  const nameToDisplay = headerData.name || MITCHELLA_INFO.name;
  const phoneToDisplay = aboutData.phone || MITCHELLA_INFO.phone;
  const emailToDisplay = aboutData.email || MITCHELLA_INFO.email;
  const bioToDisplay = aboutData.bioParagraph || 
    "A UX/UI Designer & Creative Developer specializing in Graphic Design & Frontend Engineering, crafting impactful visuals and distinctive brand identity experiences. Experienced in Figma, React, TypeScript, and Tailwind CSS to deliver creative and compelling design solutions.";

  return (
    <div className={`w-full bg-[#FAF7F2] text-[#2D372E] rounded-3xl overflow-hidden shadow-2xl border border-[#8EA86B]/30 font-sans ${className}`}>
      
      {/* 1. TOP CHECKERBOARD RIBBON */}
      <div className="h-6 sm:h-7 w-full bg-checkerboard-green border-b border-[#8EA86B]/40" />

      {/* 2. PASTEL PINK HERO HEADER BANNER */}
      <div className="bg-[#F8D5DF] p-6 sm:p-10 border-b border-[#8EA86B]/30 relative overflow-hidden">
        
        {/* Subtle background decorative shapes */}
        <div className="absolute top-[-20%] right-[-10%] w-64 h-64 rounded-full bg-white/20 blur-2xl pointer-events-none" />
        <div className="absolute bottom-[-20%] left-[20%] w-48 h-48 rounded-full bg-[#FCE89B]/20 blur-xl pointer-events-none" />

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Polaroid Photo Frame with Paperclip */}
          <div className="md:col-span-4 flex justify-center md:justify-start">
            <div className="relative group">
              
              {/* Paperclip Graphic at top-right of the polaroid */}
              <div className="absolute -top-4 right-4 z-20 w-8 h-12 text-[#6D83B0] drop-shadow-md pointer-events-none transform rotate-12">
                <svg viewBox="0 0 24 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full stroke-current stroke-[2.5]">
                  <path d="M12 4 C16 4 19 7 19 12 L19 26 C19 30 16 33 12 33 C8 33 5 30 5 26 L5 10 C5 7 8 5 11 5 C14 5 16 7 16 10 L16 24 C16 26 14 28 12 28 C10 28 8 26 8 24 L8 12" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* White Polaroid Card */}
              <div className="polaroid-card p-3 pb-8 rounded-2xl bg-white max-w-[240px] sm:max-w-[260px] shadow-xl border border-slate-100">
                <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#213628] relative">
                  <img
                    src={aboutData.profilePhoto || headerData.heroImage || "/src/assets/images/mitchella_portrait_1784910571081.jpg"}
                    alt={nameToDisplay}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top contrast-105 brightness-100"
                  />
                </div>
                <div className="pt-2 text-center font-syne font-bold text-xs text-slate-700 tracking-wide">
                  ✦ {headerData.tagline || "your favourite designer and developer"}
                </div>
              </div>

            </div>
          </div>

          {/* Right Header Text, Hello Script, Name Badge & Contacts */}
          <div className="md:col-span-8 space-y-4 text-left">
            
            {/* Tagline / Subtitle Pill */}
            <div className="pt-1">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E7EFE0] border border-[#8EA86B] text-[#4F6A2F] text-xs sm:text-sm font-mono font-bold shadow-sm">
                <span>✦ {headerData.tagline || "your favourite designer and developer"}</span>
              </div>
            </div>

            {/* Bio Paragraph */}
            <p className="text-slate-800 text-xs sm:text-sm leading-relaxed max-w-xl font-medium">
              {bioToDisplay}
            </p>

            {/* Contact Rounded Pill Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`tel:${phoneToDisplay.replace(/\s+/g, '')}`}
                onClick={() => soundFx.playPop(500)}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 hover:bg-white text-slate-800 border border-[#8EA86B]/60 text-xs font-mono font-bold shadow-sm transition-all hover:scale-105"
              >
                <div className="w-5 h-5 rounded-full bg-[#8EA86B]/20 text-[#557335] flex items-center justify-center">
                  <Phone className="w-3 h-3" />
                </div>
                <span>{phoneToDisplay}</span>
              </a>

              <a
                href={`mailto:${emailToDisplay}`}
                onClick={() => soundFx.playPop(550)}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 hover:bg-white text-slate-800 border border-[#8EA86B]/60 text-xs font-mono font-bold shadow-sm transition-all hover:scale-105"
              >
                <div className="w-5 h-5 rounded-full bg-[#8EA86B]/20 text-[#557335] flex items-center justify-center">
                  <Mail className="w-3 h-3" />
                </div>
                <span>{emailToDisplay}</span>
              </a>
            </div>

          </div>

        </div>

      </div>

      {/* 3. MAIN RESUME BODY: TWO-COLUMN EDITORIAL SHEET */}
      <div className="p-6 sm:p-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12">
          
          {/* =========================================================================
              LEFT COLUMN: Education, Softwares, Skills, Language, Hobbies
              ========================================================================= */}
          <div className="md:col-span-5 space-y-8">
            
            {/* 1. EDUCATION */}
            <div className="space-y-3">
              <h2 className="bubble-pink-title text-2xl font-bold">
                Education
              </h2>

              <div className="space-y-4">
                {educationList.map((edu, idx) => (
                  <div key={edu.id || idx} className="space-y-1">
                    <div className="font-syne font-bold text-sm text-slate-900">
                      {edu.institution}
                    </div>
                    <div className="text-xs text-slate-700 font-medium">
                      {edu.degree}
                    </div>
                    {edu.description && (
                      <div className="text-[11px] text-slate-500 italic">
                        {edu.description}
                      </div>
                    )}
                    <div className="pt-1">
                      <span className="inline-block px-3 py-0.5 rounded-full bg-[#E7EFE0] border border-[#8EA86B] text-[#4F6A2F] text-[11px] font-mono font-bold">
                        {edu.year}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. SOFTWARES / APP ICONS */}
            <div className="space-y-3">
              <h2 className="bubble-pink-title text-2xl font-bold">
                Softwares
              </h2>

              <div className="flex flex-wrap items-center gap-2.5">
                
                {/* Ps (Photoshop) */}
                <div 
                  onClick={() => soundFx.playPop(500)}
                  className="w-11 h-11 rounded-xl bg-[#8EA86B] border border-[#6E884D] text-white flex items-center justify-center font-black font-syne text-base shadow-sm hover:scale-110 transition-transform cursor-pointer"
                  title="Adobe Photoshop"
                >
                  Ps
                </div>

                {/* Ai (Illustrator) */}
                <div 
                  onClick={() => soundFx.playPop(550)}
                  className="w-11 h-11 rounded-xl bg-[#E06D91] border border-[#C54E74] text-white flex items-center justify-center font-black font-syne text-base shadow-sm hover:scale-110 transition-transform cursor-pointer"
                  title="Adobe Illustrator"
                >
                  Ai
                </div>

                {/* Figma */}
                <div 
                  onClick={() => soundFx.playPop(600)}
                  className="w-11 h-11 rounded-xl bg-[#98B5F5] border border-[#7698E2] text-white flex items-center justify-center font-black font-syne text-base shadow-sm hover:scale-110 transition-transform cursor-pointer"
                  title="Figma"
                >
                  <svg className="w-6 h-6" viewBox="0 0 38 57" fill="none">
                    <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
                    <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
                    <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
                    <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
                    <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
                  </svg>
                </div>

                {/* Canva */}
                <div 
                  onClick={() => soundFx.playPop(650)}
                  className="w-11 h-11 rounded-xl bg-[#E88CA3] border border-[#CF6E87] text-white flex items-center justify-center font-bold italic font-display text-xs shadow-sm hover:scale-110 transition-transform cursor-pointer"
                  title="Canva"
                >
                  Canva
                </div>

                {/* React / Code */}
                <div 
                  onClick={() => soundFx.playPop(700)}
                  className="w-11 h-11 rounded-xl bg-[#FDE792] border border-[#DE9B52] text-[#557335] flex items-center justify-center font-black font-syne text-xs shadow-sm hover:scale-110 transition-transform cursor-pointer"
                  title="React & TypeScript"
                >
                  <span className="tracking-tighter font-mono font-bold">&lt;/&gt;</span>
                </div>

                {/* Next.js / Tailwind */}
                <div 
                  onClick={() => soundFx.playPop(750)}
                  className="w-11 h-11 rounded-xl bg-[#6C8B49] border border-[#526B36] text-white flex items-center justify-center font-bold font-syne text-xs shadow-sm hover:scale-110 transition-transform cursor-pointer"
                  title="Tailwind CSS & Motion"
                >
                  TS
                </div>

              </div>
            </div>

            {/* 3. SKILLS */}
            <div className="space-y-3">
              <h2 className="bubble-pink-title text-2xl font-bold">
                Skills
              </h2>

              <div className="flex flex-wrap gap-2">
                {displaySkills.map((skill, idx) => (
                  <span
                    key={idx}
                    onClick={() => soundFx.playPop(600 + (idx % 6) * 40)}
                    className="px-3.5 py-1 rounded-full bg-white border border-slate-300 hover:border-[#E06D91] text-slate-800 text-xs font-mono font-medium shadow-sm transition-all hover:scale-105 cursor-pointer"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* 4. LANGUAGE */}
            <div className="space-y-3">
              <h2 className="bubble-pink-title text-2xl font-bold">
                Language
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {languagesList.map((lang, idx) => (
                  <div key={lang.id || idx} className="space-y-0.5">
                    <div className="font-syne font-bold text-sm text-slate-900">
                      {lang.name}
                    </div>
                    <div className="text-xs font-mono text-slate-600">
                      {lang.level}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. HOBBIES (Requested by user) */}
            <div className="space-y-3 pt-2">
              <h2 className="bubble-pink-title text-2xl font-bold">
                Hobbies
              </h2>

              <div className="space-y-2">
                {hobbiesList.map((hb, idx) => (
                  <div
                    key={hb.id || idx}
                    onClick={() => soundFx.playPop(500 + idx * 50)}
                    className="p-2.5 rounded-2xl bg-white/80 border border-slate-200/80 hover:border-[#E06D91] shadow-sm flex items-start gap-2.5 transition-all hover:translate-x-1 cursor-pointer"
                  >
                    <span className="text-base shrink-0">{hb.icon || (idx === 0 ? '📖' : idx === 1 ? '🧶' : idx === 2 ? '✍️' : '🎨')}</span>
                    <div>
                      <div className="font-syne font-bold text-xs text-slate-900">{hb.label}</div>
                      <div className="text-[11px] text-slate-600 leading-tight">{hb.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* =========================================================================
              RIGHT COLUMN: Experience (with vertical divider line!)
              ========================================================================= */}
          <div className="md:col-span-7 md:border-l md:border-[#2D372E]/15 md:pl-8 lg:pl-10 space-y-6">
            
            <h2 className="bubble-pink-title text-2xl font-bold">
              Experience
            </h2>

            <div className="space-y-8">
              {experienceList.map((exp: any, idx: number) => {
                const roleTitle = exp.role || exp.title;
                const companyName = exp.company || exp.organization;
                const period = exp.period || exp.year;
                const desc = exp.description;
                const highlights = exp.highlights || [];

                return (
                  <div key={exp.id || idx} className="space-y-2">
                    
                    {/* Role Title */}
                    <h3 className="font-syne font-bold text-base sm:text-lg text-slate-900">
                      {roleTitle}
                    </h3>

                    {/* Year Pill Badge */}
                    <div>
                      <span className="inline-block px-3.5 py-0.5 rounded-full bg-[#E7EFE0] border border-[#8EA86B] text-[#4F6A2F] text-xs font-mono font-bold shadow-sm">
                        {period}
                      </span>
                    </div>

                    {/* Company / Agency */}
                    {companyName && (
                      <div className="text-xs sm:text-sm font-syne font-bold text-[#557335]">
                        {companyName}
                      </div>
                    )}

                    {/* Subtitle / Description */}
                    {desc && (
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                        {desc}
                      </p>
                    )}

                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </div>

      {/* 4. FOOTER NOTE */}
      <div className="bg-[#F8D5DF]/60 p-4 border-t border-[#8EA86B]/30 flex flex-wrap items-center justify-between text-xs font-mono text-[#4F6A2F]">
        <span>✦ {nameToDisplay} • Portfolio Profile 2025</span>
      </div>

    </div>
  );
};
