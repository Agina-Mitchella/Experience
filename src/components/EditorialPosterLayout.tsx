import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { 
  Sparkles, ArrowDown, Linkedin, Mail, Phone, MapPin, ExternalLink, 
  Check, Copy, Music, Palette, Code2, Cat, Coffee, Heart, Globe, 
  Award, BookOpen, Layers, Terminal, Sparkle, Download, Calculator, Bot,
  MessageCircle, PenTool, Calendar
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { LensMode, CaseStudy } from '../types';
import { MITCHELLA_INFO, CASE_STUDIES } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';
import { usePortfolioData } from '../context/PortfolioContext';
import { PauleneRetroResumeCard } from './PauleneRetroResumeCard';

interface EditorialPosterProps {
  currentLens: LensMode;
  onLensChange: (lens: LensMode) => void;
  onSelectCaseStudy: (study: CaseStudy) => void;
  onOpenCalculator: () => void;
  onOpenAi: () => void;
  onOpenResume: () => void;
  onOpenBooking: () => void;
}

const TiltCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-7, 7]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    if (!width || !height) return;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.015, y: -4 }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className={`relative ${className}`}
    >
      {children}
    </motion.div>
  );
};

const ParallaxImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
}> = ({ src, alt, className = "" }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <div ref={containerRef} className="w-full h-full overflow-hidden relative">
      <motion.img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        style={{ y }}
        className={`w-full h-full object-cover transform-gpu backface-hidden ${className}`}
      />
    </div>
  );
};

const SKILLS_AND_TOOLS = [
  { name: "React 19 & Next.js", badge: "Engineering", color: "border-[#E06D91]/40 text-[#E06D91]" },
  { name: "Figma Component Systems", badge: "Design", color: "border-[#E06D91]/40 text-[#E06D91]" },
  { name: "TypeScript", badge: "Language", color: "border-[#E06D91]/40 text-[#E06D91]" },
  { name: "UX Research & Wireframing", badge: "Strategy", color: "border-[#E06D91]/40 text-[#E06D91]" },
  { name: "Tailwind CSS", badge: "Styling", color: "border-[#E06D91]/40 text-[#E06D91]" },
  { name: "Gemini AI API", badge: "AI", color: "border-[#E06D91]/40 text-[#E06D91]" },
  { name: "Design Tokens & Variables", badge: "Tokens", color: "border-[#E06D91]/40 text-[#E06D91]" },
  { name: "Node.js & Express", badge: "Backend", color: "border-[#E06D91]/40 text-[#E06D91]" },
  { name: "Rapid Prototyping", badge: "Product", color: "border-[#E06D91]/40 text-[#E06D91]" },
  { name: "Framer Motion", badge: "Animation", color: "border-[#E06D91]/40 text-[#E06D91]" },
  { name: "CRO & AB Testing", badge: "Growth", color: "border-[#E06D91]/40 text-[#E06D91]" },
  { name: "PostgreSQL & Drizzle", badge: "Data", color: "border-[#E06D91]/40 text-[#E06D91]" },
  { name: "WCAG Accessibility", badge: "A11y", color: "border-[#E06D91]/40 text-[#E06D91]" },
];

export const EditorialPosterLayout: React.FC<EditorialPosterProps> = ({
  currentLens,
  onLensChange,
  onSelectCaseStudy,
  onOpenCalculator,
  onOpenAi,
  onOpenResume,
  onOpenBooking
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeHobby, setActiveHobby] = useState<string | null>(null);
  const [profileLayoutMode, setProfileLayoutMode] = useState<'retro' | 'editorial'>('retro');
  const { data } = usePortfolioData();

  const headerData = data.header || {};
  const heroData = data.hero || {};
  const aboutData = data.about || {};
  const educationItems = data.education || [];
  const experienceItems = data.experience || [];
  const skillCategories = data.skills || [];
  const languagesList = data.languages || [];
  const hobbiesList = data.hobbies || [];
  const contactFooter = data.contactFooter || {};
  const tickerSkills = (data.tickerSkills && data.tickerSkills.length > 0) ? data.tickerSkills : SKILLS_AND_TOOLS;

  const emailToUse = aboutData.email || contactFooter.email || MITCHELLA_INFO.email;
  const phoneToUse = aboutData.whatsappNumber || contactFooter.whatsapp || MITCHELLA_INFO.phone;
  const whatsappUrl = `https://wa.me/${phoneToUse.replace(/[^0-9]/g, '')}`;

  const handleCopyEmail = (e: React.MouseEvent) => {
    soundFx.playChime();
    navigator.clipboard.writeText(emailToUse);
    setCopiedEmail(true);

    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 35,
      spread: 60,
      origin: { x: (rect.left + rect.width / 2) / window.innerWidth, y: rect.top / window.innerHeight }
    });

    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const hobbies = [
    { id: 'reading', label: 'Reading', icon: <BookOpen className="w-5 h-5 text-[#CF6E87]" />, note: 'Diving deep into literature, fiction, history, and compelling books.' },
    { id: 'crochet', label: 'Crochet & Yarn Art', icon: <Heart className="w-5 h-5 text-[#E06D91]" />, note: 'Crafting intricate tactile textiles, custom patterns, and handmade yarn art.' },
    { id: 'writing', label: 'Creative Writing', icon: <PenTool className="w-5 h-5 text-emerald-400" />, note: 'Authoring articles on UI aesthetics, human-centric design, and digital narratives.' },
    { id: 'crafting', label: 'Crafting & Physical Design', icon: <Palette className="w-5 h-5 text-[#CF6E87]" />, note: 'Paper crafting, physical prototyping, mixed media, and tactile DIY projects.' }
  ];

  return (
    <div className="w-full bg-[#213628] text-[#F4F0EA] font-sans transition-colors duration-500 overflow-x-hidden">
      
      {/* =========================================================================
          SECTION 1: HERO EDITORIAL POSTER (Dark Background)
          ========================================================================= */}
      <section className="relative min-h-screen pt-20 pb-12 px-4 sm:px-8 max-w-7xl mx-auto flex flex-col justify-between overflow-hidden">
        
        {/* Hero Top Grid Content */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto">
          
          {/* Left Column: Personal Editorial Portrait Card */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md aspect-[4/5] liquid-glass p-3.5 rounded-3xl shadow-2xl overflow-hidden group">
              
              {/* Portrait Image */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#121814]">
                <ParallaxImage
                  src={heroData.heroImage || aboutData.profilePhoto || "/src/assets/images/mitchella_portrait_1784910571081.jpg"}
                  alt={heroData.headline || "Mitchella Agina Portrait"}
                  className="contrast-105 brightness-100"
                />
                
                {/* Subtle Bottom Vignette Gradient */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#121814]/80 to-transparent pointer-events-none" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full liquid-glass-button text-[#121814] text-xs font-syne font-extrabold uppercase tracking-wider shadow-md flex items-center gap-1.5">
                  <span>{heroData.badgeText || headerData.tagline || "✦ UX/UI Designer & Creative Developer"}</span>
                </div>

                {/* Bottom Location Overlay */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl liquid-glass border border-white/20 space-y-0.5">
                  <div className="text-[11px] font-mono text-[#E06D91] uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#E06D91] animate-ping" />
                    <span>{heroData.locationText || aboutData.location || "Nairobi, Kenya / Remote Worldwide"}</span>
                  </div>
                  <div className="text-sm font-bold text-[#F4F0EA]">{headerData.name || heroData.headline || "Mitchella Agina"}</div>
                </div>
              </div>

              {/* Sparkle Corner Decor */}
              <div className="absolute -top-3 -right-3 text-[#E06D91] text-xl font-editorial">✦</div>
              <div className="absolute -bottom-3 -left-3 text-[#E06D91] text-xl font-editorial">✦</div>
            </div>
          </div>

          {/* Right Column: Title, One-Line Tagline, Social Links, Philosophy Quote, CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Header / Title block */}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full liquid-glass-pill text-[#E06D91] text-xs font-mono font-medium">
                <span className="w-2 h-2 rounded-full bg-[#E06D91]" />
                <span>{aboutData.availability || "Available for Select Projects & Full-Time Roles"}</span>
              </div>
              <h1 className="text-4xl sm:text-6xl font-syne font-extrabold text-[#F4F0EA] tracking-tight leading-none">
                {headerData.name || heroData.headline || "Mitchella Agina"}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 font-sans max-w-xl leading-relaxed">
                {heroData.subline || "I design world-class user experiences and engineer production-grade web applications."}
              </p>
            </div>

            {/* Primary CTA + Ghost/Outline Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#case-studies"
                onClick={(e) => {
                  e.preventDefault();
                  soundFx.playPop(500);
                  const el = document.getElementById('case-studies');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="px-6 py-3.5 rounded-full liquid-glass-button text-white font-syne font-extrabold text-xs uppercase tracking-wider transition-all hover:scale-[1.02] active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <span>{heroData.ctaButtonText || "Explore Client Works"}</span>
                <span className="text-sm">✦</span>
              </a>

              <button
                onClick={handleCopyEmail}
                className="px-4 py-3.5 rounded-full liquid-glass-pill hover:border-[#E06D91] text-[#F4F0EA] hover:text-[#E06D91] text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#E06D91]" /> : <Copy className="w-3.5 h-3.5 text-[#E06D91]" />}
                <span>{copiedEmail ? "Copied!" : emailToUse}</span>
              </button>
            </div>

          </div>

        </div>

        {/* Fast-Paced Auto-Scrolling Marquee of Technical Skills & Design Tools */}
        <div className="mt-12 relative w-full overflow-hidden bg-[#121814]/90 border-y border-[#E06D91]/30 py-3.5 group">
          {/* Side Fade Gradient Masks */}
          <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#121814] to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#121814] to-transparent z-10 pointer-events-none" />

          {/* Pause Indicator Badge on Hover */}
          <div className="absolute top-1 right-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[9px] font-mono uppercase tracking-widest text-[#E06D91] bg-[#16221A] px-2.5 py-0.5 rounded-full border border-[#E06D91]/30 shadow-md">
            ✦ Hovered — Scroll Paused
          </div>

          <div className="animate-marquee flex items-center gap-4">
            {[...tickerSkills, ...tickerSkills].map((skill, idx) => (
              <div
                key={idx}
                className={`shrink-0 flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16221A] border ${skill.color || 'border-[#E06D91]/40 text-[#E06D91]'} text-xs font-mono font-semibold transition-all hover:scale-105 hover:border-[#E06D91] shadow-sm cursor-pointer`}
                onClick={() => soundFx.playPop(600 + (idx % 5) * 50)}
              >
                <span className="text-[#E06D91] font-bold">✦</span>
                <span className="text-[#F4F0EA]">{skill.name}</span>
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-white/10 uppercase tracking-wider text-slate-300">
                  {skill.badge}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Rotating "Scroll down ✦" Badge */}
        <div className="relative z-10 flex justify-center pt-8 pb-4">
          <a
            href="#about-section"
            onClick={() => soundFx.playPop(300)}
            className="group relative w-20 h-20 rounded-full bg-[#E06D91] hover:bg-[#c54e74] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform cursor-pointer"
          >
            {/* Rotating Outer Text Ring */}
            <svg className="absolute inset-0 w-full h-full animate-spin-slow" viewBox="0 0 100 100">
              <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
              <text className="text-[10px] font-syne font-extrabold uppercase tracking-widest fill-white">
                <textPath href="#circlePath">
                  ✦ SCROLL DOWN ✦ EXPLORE WORKS
                </textPath>
              </text>
            </svg>
            
            {/* Center Down Arrow */}
            <ArrowDown className="w-6 h-6 text-white group-hover:translate-y-1 transition-transform" />
          </a>
        </div>

      </section>

      {/* =========================================================================
          SECTION 2: MAIN EDITORIAL SHEET ("Hello, I'm Mitchella!") (Warm Cream Linen)
          ========================================================================= */}
      <section id="about-section" className="bg-[#EFECE6] text-[#121814] py-20 px-4 sm:px-8 shadow-2xl relative rounded-t-[40px]">
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Header Row: "Hello, I'm Mitchella !" + Profile & Contacts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Big Headline & Intro */}
            <div className="lg:col-span-6 space-y-6">
              
              <div className="space-y-2">
                <span className="text-[#E06D91] text-xl font-editorial">✦ Introduction</span>
                <h2 className="text-5xl sm:text-7xl font-syne font-extrabold tracking-tight text-[#121814] leading-none">
                  Hello, <br />
                  <span className="font-editorial italic font-normal text-[#121814]">{aboutData.introHeading || "I'm Mitchella !"}</span>
                </h2>
              </div>

              {/* Clickable Pill Badge */}
              <div className="pt-2">
                <a
                  href={aboutData.linkedinUrl || "https://linkedin.com"}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => soundFx.playPop(600)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E06D91] hover:bg-[#c54e74] text-white font-syne text-xs font-bold uppercase tracking-wider transition-transform hover:scale-105 active:scale-95 shadow-lg cursor-pointer"
                >
                  <span className="text-sm">✦</span>
                  <span>{aboutData.linkedinUrl?.replace('https://', '') || 'linkedin.com/in/mitchella-agina'}</span>
                </a>
              </div>

            </div>

            {/* Right Column: Profile Photo Card with Floating Pill & Contact Box */}
            <div className="lg:col-span-6 space-y-8">
              
              {/* Image Box */}
              <div className="relative rounded-3xl overflow-hidden bg-[#213628] p-3 shadow-xl max-w-md mx-auto lg:ml-auto border border-[#E06D91]/20">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#121814]">
                  <ParallaxImage
                    src={aboutData.profilePhoto || heroData.heroImage || "/src/assets/images/mitchella_portrait_1784910571081.jpg"}
                    alt={heroData.headline || "Mitchella Agina Profile"}
                    className="contrast-105 brightness-100"
                  />
                  
                  {/* Subtle Bottom Vignette Gradient */}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#121814]/75 to-transparent pointer-events-none" />
                  
                  {/* Floating Date Badge */}
                  <div className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-[#E06D91] text-white text-xs font-syne font-bold uppercase shadow-md">
                    {aboutData.availability || "Available for Select Projects"}
                  </div>

                  {/* Floating Location Badge */}
                  <div className="absolute bottom-4 right-4 px-4 py-1.5 rounded-full bg-[#213628] text-[#F4F0EA] text-xs font-syne font-bold uppercase shadow-md border border-[#E06D91]/40">
                    {aboutData.location || "Nairobi / Remote"}
                  </div>
                </div>
              </div>

              {/* Contact Box with Outline Ghost Text ("CONTACT") */}
              <div className="relative p-6 sm:p-8 rounded-3xl bg-[#213628] text-[#F4F0EA] shadow-2xl overflow-hidden space-y-4 border border-[#E06D91]/20">
                
                {/* Background Outline Text */}
                <div className="absolute inset-0 pointer-events-none select-none opacity-[0.08] flex flex-col justify-center -rotate-6 scale-125">
                  <div className="font-syne text-7xl font-extrabold text-stroke-cream uppercase whitespace-nowrap">
                    CONTACT CONTACT
                  </div>
                  <div className="font-syne text-7xl font-extrabold text-stroke-gold uppercase whitespace-nowrap">
                    DIRECT DIRECT
                  </div>
                </div>

                <div className="relative z-10 space-y-4">
                  <h3 className="text-2xl font-editorial italic text-[#E06D91]">Contact Information</h3>
                  
                  <div className="space-y-2 text-xs font-mono text-[#F4F0EA]/90">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#E06D91]" />
                      <span>{aboutData.location || "Nairobi, Kenya / Remote Worldwide"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#E06D91]" />
                      <span>{emailToUse}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-4 h-4 text-emerald-400" />
                      <span>WhatsApp / Call: <a href={whatsappUrl} target="_blank" rel="noreferrer" className="text-[#E06D91] underline hover:text-[#c54e74]">{phoneToUse}</a></span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      onClick={() => {
                        soundFx.playChime();
                        onOpenBooking();
                      }}
                      className="px-5 py-3 rounded-full bg-[#E06D91] hover:bg-[#c54e74] text-white font-syne font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer flex items-center gap-2"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Schedule 15m Chat</span>
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* =========================================================================
              SECTION 3: EDUCATION, EXPERIENCE, SKILLS, LANGUAGES & HOBBIES
              ========================================================================= */}
          <div className="pt-8 border-t border-[#121814]/15 space-y-6">
            
            {/* Section 3 Control Bar with Mode Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#E06D91] font-bold">
                  ✦ SECTION 03 / CAREER & CRAFT
                </span>
                <h2 className="text-3xl sm:text-4xl font-editorial italic text-[#121814]">
                  Background, Experience & Skills
                </h2>
              </div>

              {/* View Switcher Toggle */}
              <div className="flex items-center bg-[#213628] p-1 rounded-full border border-[#E06D91]/30 text-xs shadow-md">
                <button
                  onClick={() => {
                    soundFx.playPop(500);
                    setProfileLayoutMode('retro');
                  }}
                  className={`px-4 py-1.5 rounded-full font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                    profileLayoutMode === 'retro'
                      ? 'bg-[#E06D91] text-white font-bold shadow-sm'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <span>🌸 Retro Pastel Y2K</span>
                </button>
                <button
                  onClick={() => {
                    soundFx.playPop(550);
                    setProfileLayoutMode('editorial');
                  }}
                  className={`px-4 py-1.5 rounded-full font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                    profileLayoutMode === 'editorial'
                      ? 'bg-[#E06D91] text-white font-bold shadow-sm'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <span>✦ Editorial Linen</span>
                </button>
              </div>
            </div>

            {/* Content Display */}
            {profileLayoutMode === 'retro' ? (
              <div className="pt-2">
                <PauleneRetroResumeCard onOpenBooking={onOpenBooking} />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
                
                {/* Left Side: Education & Experience */}
                <div className="md:col-span-7 space-y-10">
                  
                  {/* Education Section */}
                  <div className="space-y-6">
                    <h3 className="bubble-pink-title text-3xl font-bold flex items-center gap-2">
                      Education
                    </h3>

                    <div className="space-y-4 text-xs font-sans">
                      {educationItems?.map((edu, idx) => (
                        <div key={idx} className="p-4 rounded-2xl bg-white/70 border border-[#121814]/10 space-y-1 shadow-sm">
                          <div className="flex items-center justify-between font-mono text-[#4F6A2F] font-bold">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#E7EFE0] border border-[#8EA86B] text-xs">{edu.year}</span>
                            <span className="text-slate-800">{edu.institution}</span>
                          </div>
                          <div className="font-syne font-bold text-sm text-[#121814] pt-1">
                            {edu.degree}
                          </div>
                          <div className="text-slate-600 text-[11px]">
                            {edu.description}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Experience Section */}
                  <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF7F2] text-[#121814] shadow-xl space-y-6 border border-[#8EA86B]/40">
                    <div className="flex items-center justify-between">
                      <h3 className="bubble-pink-title text-3xl font-bold">
                        Experience
                      </h3>
                      <span className="text-2xl text-[#8EA86B]">✦</span>
                    </div>

                    <div className="space-y-5 text-xs font-sans">
                      {experienceItems?.map((exp, idx) => (
                        <div key={exp.id || idx} className={`space-y-1.5 ${idx > 0 ? 'pt-4 border-t border-[#121814]/15' : ''}`}>
                          <div className="flex items-center justify-between font-mono font-bold text-[#121814]">
                            <span className="px-3 py-0.5 rounded-full bg-[#E7EFE0] border border-[#8EA86B] text-[#4F6A2F] text-[11px]">
                              {exp.period || exp.year}
                            </span>
                            <span className="text-xs text-[#557335] font-syne">{exp.company || exp.organization}</span>
                          </div>
                          <div className="font-syne font-bold text-sm text-slate-900">
                            {exp.role || exp.title}
                          </div>
                          <p className="text-slate-700 leading-relaxed">
                            {exp.description}
                          </p>
                        </div>
                      ))}
                    </div>

                  </div>

                </div>

                {/* Right Side: Technical Skills, Languages & Hobbies */}
                <div className="md:col-span-5 space-y-8">
                  
                  {/* Softwares App Badges */}
                  <div className="space-y-3">
                    <h3 className="bubble-pink-title text-2xl font-bold">
                      Softwares
                    </h3>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-[#8EA86B] border border-[#6E884D] text-white flex items-center justify-center font-black font-syne text-sm shadow-sm" title="Photoshop">Ps</div>
                      <div className="w-10 h-10 rounded-xl bg-[#E06D91] border border-[#C54E74] text-white flex items-center justify-center font-black font-syne text-sm shadow-sm" title="Illustrator">Ai</div>
                      <div className="w-10 h-10 rounded-xl bg-[#98B5F5] border border-[#7698E2] text-white flex items-center justify-center font-bold text-xs shadow-sm" title="Figma">Figma</div>
                      <div className="w-10 h-10 rounded-xl bg-[#E88CA3] border border-[#CF6E87] text-white flex items-center justify-center font-bold italic font-display text-xs shadow-sm" title="Canva">Canva</div>
                      <div className="w-10 h-10 rounded-xl bg-[#FDE792] border border-[#DE9B52] text-[#557335] flex items-center justify-center font-black font-syne text-xs shadow-sm" title="React / TypeScript">&lt;/&gt;</div>
                      <div className="w-10 h-10 rounded-xl bg-[#6C8B49] border border-[#526B36] text-white flex items-center justify-center font-bold font-syne text-xs shadow-sm" title="Tailwind">TS</div>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="space-y-4">
                    <h3 className="bubble-pink-title text-2xl font-bold">
                      Skills
                    </h3>

                    <div className="space-y-4 text-xs">
                      {skillCategories?.map((cat, idx) => {
                        const categoryTitle = cat.categoryName || cat.category || "Skills";
                        const tagsList: string[] = Array.isArray(cat.tags)
                          ? cat.tags
                          : (Array.isArray(cat.skills)
                            ? cat.skills
                            : (typeof cat.tags === 'string'
                              ? cat.tags.split(',').map((s: string) => s.trim()).filter(Boolean)
                              : (typeof cat.skills === 'string'
                                ? cat.skills.split(',').map((s: string) => s.trim()).filter(Boolean)
                                : [])));
                        return (
                          <div key={idx} className="space-y-1.5">
                            <div className="font-syne font-bold text-slate-800 uppercase tracking-wider text-[11px]">
                              {categoryTitle}
                            </div>
                            <div className="flex flex-wrap gap-2 font-mono">
                              {tagsList.map((skill, sIdx) => (
                                <span key={sIdx} className="px-3 py-1 rounded-full bg-white border border-slate-300 text-slate-800 font-medium text-xs shadow-sm hover:border-[#E06D91] transition-colors">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Languages */}
                  <div className="space-y-3 pt-2">
                    <h3 className="bubble-pink-title text-2xl font-bold">
                      Language
                    </h3>
                    <div className="grid grid-cols-3 gap-2 text-xs font-mono text-center">
                      {languagesList?.map((lang) => (
                        <div key={lang.name} className="p-3 rounded-2xl bg-white/80 border border-[#8EA86B]/30 shadow-sm">
                          <div className="font-bold text-[#121814]">{lang.name}</div>
                          <div className="text-[10px] text-slate-500">{lang.level}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Hobbies & Interests (Interactive Cards) */}
                  <div className="space-y-3 pt-2">
                    <h3 className="bubble-pink-title text-2xl font-bold">
                      Hobbies
                    </h3>

                    <div className="grid grid-cols-2 gap-3">
                      {hobbiesList?.map((hb) => (
                        <button
                          key={hb.id}
                          onClick={() => {
                            soundFx.playPop(500);
                            setActiveHobby(hb.id);
                          }}
                          className="p-3.5 rounded-2xl bg-white/90 hover:bg-white border border-slate-200/80 hover:border-[#E06D91] transition-all text-left space-y-1.5 cursor-pointer shadow-sm group hover:-translate-y-0.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-base">{hb.icon || "✦"}</span>
                            <span className="text-[10px] font-mono text-[#E06D91] opacity-0 group-hover:opacity-100 transition-opacity">view ✦</span>
                          </div>
                          <div className="font-syne font-bold text-xs text-[#121814]">
                            {hb.label}
                          </div>
                          <p className="text-[10px] text-slate-600 line-clamp-2 leading-tight">
                            {hb.note}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Active Hobby Note Display */}
                  <AnimatePresence>
                    {activeHobby && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="p-4 rounded-2xl bg-[#213628] text-[#E06D91] border border-[#E06D91]/30 text-xs font-mono shadow-md"
                      >
                        {hobbiesList.find((h) => h.id === activeHobby)?.note}
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>

              </div>
            )}

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 4: INTERACTIVE CASE STUDIES & ROI CALCULATOR
          ========================================================================= */}
      <section id="case-studies" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E06D91]/30 pb-8">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E06D91]/15 border border-[#E06D91]/30 text-[#E06D91] text-xs font-mono uppercase tracking-widest font-bold">
              <Layers className="w-3.5 h-3.5" />
              <span>Selected Works</span>
            </span>
            <h2 className="text-4xl sm:text-5xl font-syne font-extrabold text-[#F4F0EA] tracking-tight">
              Interactive Client Case Studies
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Real-world client transformations featuring empirical user research, design tokens, and modular React 19 architecture.
            </p>
          </div>
        </div>

        {/* Case Studies Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {(data.caseStudies && data.caseStudies.length > 0 ? data.caseStudies : CASE_STUDIES).map((study) => (
            <TiltCard
              key={study.id}
              className="p-6 rounded-3xl liquid-glass hover:border-[#E06D91]/60 shadow-2xl space-y-5 flex flex-col justify-between group cursor-pointer transition-all hover:shadow-[0_16px_50px_rgba(224,109,145,0.2)]"
            >
              {/* Image Container with Crisp HD Fitting */}
              <div 
                className="relative aspect-[16/10] sm:aspect-video rounded-2xl overflow-hidden bg-[#121814] border border-white/10 flex items-center justify-center"
              >
                {/* Subtle ambient fill only if containment is active */}
                {study.imageFit === 'contain' && (
                  <img
                    src={study.heroImage}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover filter blur-lg opacity-25 scale-105 pointer-events-none"
                  />
                )}

                {/* Main HD Image - Crisp edge-to-edge presentation */}
                <img
                  src={study.heroImage}
                  alt={study.title}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  className={`relative z-10 w-full h-full group-hover:scale-[1.02] transition-transform duration-300 ${
                    study.imageFit === 'contain'
                      ? 'object-contain p-2'
                      : `object-cover ${
                          study.imagePosition === 'center'
                            ? 'object-center'
                            : study.imagePosition === 'bottom'
                            ? 'object-bottom'
                            : 'object-top'
                        }`
                  }`}
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none opacity-30 group-hover:opacity-10 transition-opacity z-10" />

                <div className="absolute top-3 left-3 px-3 py-1 rounded-full liquid-glass-pill text-[#F4F0EA] text-[10px] font-mono pointer-events-none z-20">
                  {study.category}
                </div>

                {/* Corner Link */}
                {(() => {
                  const isRequest = Boolean(
                    study.isRequestOnly ||
                    study.requestUrl ||
                    study.title?.toLowerCase().includes('monsiel') ||
                    study.title?.toLowerCase().includes('worklin') ||
                    study.client?.toLowerCase().includes('monsiel') ||
                    study.client?.toLowerCase().includes('worklin')
                  );
                  const studyLink = isRequest
                    ? (study.requestUrl || "#contact")
                    : (study.projectUrl || study.liveUrl || study.prototypeUrl || study.figmaUrl || study.githubUrl || data.about?.linkedinUrl || "https://www.linkedin.com/in/mitchella-agina/");
                  const studyLabel = isRequest
                    ? 'Request Link'
                    : (study.projectUrl ? 'Visit Project' : (study.prototypeUrl ? 'View' : (study.liveUrl ? 'Live Site' : (study.figmaUrl ? 'Figma' : 'LinkedIn'))));

                  return (
                    <a
                      href={studyLink}
                      target={studyLink.startsWith('#') ? undefined : (studyLink.startsWith('mailto:') ? undefined : "_blank")}
                      rel="noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (studyLink.startsWith('#')) {
                          e.preventDefault();
                          const targetEl = document.querySelector(studyLink);
                          if (targetEl) {
                            targetEl.scrollIntoView({ behavior: 'smooth' });
                          } else {
                            window.location.hash = studyLink;
                          }
                        }
                      }}
                      className="absolute top-3 right-3 px-3 py-1.5 rounded-full liquid-glass-pill bg-[#121814]/90 hover:bg-[#E06D91] text-[#F4F0EA] hover:text-white text-xs font-mono font-medium shadow-lg z-20 flex items-center gap-1.5 transition-all cursor-pointer group/link border border-white/20 hover:border-[#E06D91]"
                      title={isRequest ? "Request Case Study Link" : "Open Project / Profile Link"}
                    >
                      <span>{studyLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>
                  );
                })()}
              </div>

              {/* Body Content */}
              <div 
                className="space-y-3 flex-1 flex flex-col justify-between"
                style={{ transform: "translateZ(20px)" }}
              >
                <div>
                  <h3 className="text-2xl font-syne font-extrabold text-[#F4F0EA] group-hover:text-[#E06D91] transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">
                    {study.subtitle}
                  </p>
                </div>

                {/* Tags & Meta Details */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="px-2.5 py-1 rounded-lg bg-[#16221A] border border-white/10 text-[#E06D91] text-[11px] font-mono">
                    {study.client}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#16221A] border border-white/10 text-slate-400 text-[11px] font-mono">
                    {study.year}
                  </span>
                  {Array.isArray(study.tags?.design) && study.tags.design.slice(0, 2).map((t, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-lg bg-white/5 text-slate-300 text-[11px] font-mono border border-white/5">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Read Breakdown CTA */}
                <button
                  onClick={() => {
                    soundFx.playChime();
                    onSelectCaseStudy(study);
                  }}
                  className="w-full py-3 px-4 rounded-full liquid-glass-pill hover:bg-[#E06D91] hover:text-white text-[#F4F0EA] font-syne font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Read Interactive Case Breakdown</span>
                  <span>✦</span>
                </button>
              </div>

            </TiltCard>
          ))}
        </div>

      </section>

    </div>
  );
};
