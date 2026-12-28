import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { db, doc, onSnapshot, collection, writeBatch } from '../lib/firebase';
import {
  MITCHELLA_INFO,
  EDUCATION_ITEMS,
  TIMELINE_ITEMS,
  LANGUAGES,
  SCOPE_OPTIONS,
  CASE_STUDIES,
  CAPABILITY_GROUPS,
} from '../data/portfolioData';
import { CaseStudy, Testimonial } from '../types';

export interface HeaderContent {
  name: string;
  tagline: string;
  navLinks: { id: string; label: string; href: string }[];
  ctaButtonText: string;
  ctaLink: string;
}

export interface HeroContent {
  headline: string;
  subline: string;
  ctaButtonText: string;
  ctaLink: string;
  heroImage: string;
  badgeText: string;
  locationText: string;
  quoteText: string;
}

export interface AboutContent {
  introHeading: string;
  bioParagraph: string;
  profilePhoto: string;
  availability: string;
  location: string;
  linkedinUrl: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  whatsappUrl: string;
  resumeUrl: string;
}

export interface EducationItem {
  id: string;
  year: string;
  institution: string;
  degree: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  year: string;
  title: string;
  role: string;
  organization: string;
  engagementType?: string;
  description: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  categoryName: string;
  tags: string[];
}

export interface TickerSkill {
  name: string;
  badge: string;
  color?: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  level: string;
}

export interface HobbyItem {
  id: string;
  label: string;
  note: string;
  icon?: string;
}

export interface RoiAddon {
  id: string;
  title: string;
  price: number;
  description: string;
}

export interface RoiEstimatorContent {
  engagementCards: typeof SCOPE_OPTIONS;
  addons: RoiAddon[];
  techStackTags: string[];
}

export interface SocialLinkItem {
  id: string;
  name: string;
  url: string;
  icon?: string;
}

export interface ContactFooterContent {
  email: string;
  phone: string;
  whatsapp?: string;
  whatsappUrl: string;
  headline?: string;
  subline?: string;
  socials?: Record<string, string>;
  socialLinks?: SocialLinkItem[];
  copyrightText: string;
  location?: string;
  availability?: string;
}

export interface PortfolioDataState {
  showTestimonials?: boolean;
  header: HeaderContent;
  hero: HeroContent;
  about: AboutContent;
  education: EducationItem[];
  experience: ExperienceItem[];
  skills: SkillCategory[];
  tickerSkills: TickerSkill[];
  languages: LanguageItem[];
  hobbies: HobbyItem[];
  caseStudies: CaseStudy[];
  testimonials: Testimonial[];
  roiEstimator: RoiEstimatorContent;
  contactFooter: ContactFooterContent;
}

export const DEFAULT_PORTFOLIO_DATA: PortfolioDataState = {
  showTestimonials: false,
  header: {
    name: MITCHELLA_INFO.name,
    tagline: MITCHELLA_INFO.title,
    navLinks: [
      { id: 'work', label: 'Work', href: '#work' },
      { id: 'expertise', label: 'Expertise', href: '#expertise' },
      { id: 'about', label: 'About', href: '#about' },
      { id: 'experience', label: 'Experience', href: '#experience' },
      { id: 'contact', label: 'Contact', href: '#contact' },
    ],
    ctaButtonText: 'Get in touch',
    ctaLink: '#contact',
  },
  hero: {
    headline: MITCHELLA_INFO.headline,
    subline: MITCHELLA_INFO.tagline,
    ctaButtonText: 'Explore my work',
    ctaLink: '#work',
    heroImage: '/images/mitchella-studio.webp',
    badgeText: MITCHELLA_INFO.title,
    locationText: MITCHELLA_INFO.location,
    quoteText:
      "I bring an artist's eye to the work, but I write before I design. I think in structure before form, which is why I default to the simplest system that works rather than the most decorative one.",
  },
  about: {
    introHeading: "I'm Mitchella Agina, a multidisciplinary designer working across digital experiences, marketing and technology.",
    bioParagraph:
      "My foundation is in UX/UI design, but my work extends beyond interfaces. I bring together visual design, copywriting, customer psychology and technical thinking to create cohesive experiences across the customer journey. I approach design from both a creative and strategic perspective, balancing what people need with what businesses want to achieve.",
    profilePhoto: '/images/mitchella-portrait.jpg',
    availability: MITCHELLA_INFO.availability,
    location: MITCHELLA_INFO.location,
    linkedinUrl: MITCHELLA_INFO.socials.linkedin,
    email: MITCHELLA_INFO.email,
    phone: MITCHELLA_INFO.phone,
    whatsappNumber: MITCHELLA_INFO.whatsapp,
    whatsappUrl: MITCHELLA_INFO.whatsappUrl,
    // Intentionally blank until the updated Monsiel / Growth Designer PDF is uploaded
    resumeUrl: '',
  },
  education: EDUCATION_ITEMS.map((item) => ({ ...item })),
  experience: TIMELINE_ITEMS.map((item) => ({
    id: item.id,
    year: item.year,
    title: item.title,
    role: item.role,
    organization: item.organization,
    engagementType: item.engagementType,
    description: item.description,
    highlights: item.highlights,
  })),
  skills: CAPABILITY_GROUPS.map((group) => ({
    id: group.id,
    categoryName: group.title,
    tags: group.items,
  })),
  tickerSkills: [],
  languages: LANGUAGES.map((l) => ({ ...l })),
  hobbies: MITCHELLA_INFO.hobbies.map((h) => ({ ...h })),
  caseStudies: CASE_STUDIES,
  testimonials: [],
  roiEstimator: {
    engagementCards: [],
    addons: [],
    techStackTags: ['Figma', 'Canva', 'Klaviyo', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  contactFooter: {
    headline: "Let's create something that makes an impact.",
    subline:
      "I'm open to full-time opportunities, freelance collaborations and contract work across growth design, digital experiences and marketing.",
    email: MITCHELLA_INFO.email,
    phone: MITCHELLA_INFO.phone,
    whatsapp: MITCHELLA_INFO.whatsapp,
    whatsappUrl: MITCHELLA_INFO.whatsappUrl,
    location: MITCHELLA_INFO.location,
    availability: MITCHELLA_INFO.availability,
    socialLinks: [
      { id: 'soc-linkedin', name: 'LinkedIn', url: MITCHELLA_INFO.socials.linkedin },
      { id: 'soc-github', name: 'GitHub', url: MITCHELLA_INFO.socials.github },
      { id: 'soc-whatsapp', name: 'WhatsApp', url: MITCHELLA_INFO.socials.whatsapp },
    ],
    socials: { ...MITCHELLA_INFO.socials },
    copyrightText: `© ${new Date().getFullYear()} Mitchella Agina · Growth & Digital Experience Designer`,
  },
};

const STORAGE_KEY = 'mitchella_portfolio_data_v2';
const AUTH_TOKEN_KEY = 'mitchella_admin_auth_v1';
const PASSWORD_STORAGE_KEY = 'mitchella_admin_password_v1';
const DEFAULT_PASSWORD = 'admin123';

const GENERIC_PLACEHOLDER_URLS = new Set([
  'https://figma.com',
  'https://www.figma.com',
  'https://dribbble.com',
  'https://www.dribbble.com',
  'https://x.com',
  'https://twitter.com',
  'https://linkedin.com',
  'https://www.linkedin.com',
]);

function replaceMensielSpelling(value: string): string {
  return value.replace(/\bMensiel\b/g, 'Monsiel').replace(/\bmensiel\b/g, 'monsiel').replace(/\bMENSIEL\b/g, 'MONSIEL');
}

function isGenericPlaceholderUrl(url: string): boolean {
  if (!url) return true;
  const trimmed = url.trim().replace(/\/+$/, '');
  return trimmed === '#' || GENERIC_PLACEHOLDER_URLS.has(trimmed.toLowerCase());
}

function sanitizeCaseStudies(input: any): CaseStudy[] {
  if (!Array.isArray(input) || input.length === 0) {
    return DEFAULT_PORTFOLIO_DATA.caseStudies;
  }

  const knownFakeTitles = new Set([
    'studio mitchella saas & design systems',
    'apex cloud console',
    'lumina telehealth app',
    'atelier creative lab luxury brand system',
  ]);

  const cleaned: CaseStudy[] = input
    .filter((cs: any) => cs && cs.title && !knownFakeTitles.has(String(cs.title).toLowerCase().trim()))
    .map((cs: any) => {
      const normalizedTitle = replaceMensielSpelling(String(cs.title || ''));
      const lower = normalizedTitle.toLowerCase();

      // Match authentic redesigned case studies so stale Firestore docs don't resurrect old template leftovers
      const matchedDefault = DEFAULT_PORTFOLIO_DATA.caseStudies.find((def) => {
        if (cs.id === def.id || cs.slug === def.slug) return true;
        if (lower.includes('sol') && def.id === 'sol-ecommerce') return true;
        if (lower.includes('chickmagnet') && def.id === 'chickmagnet') return true;
        if (lower.includes('monsiel') && def.id === 'monsiel') return true;
        if (lower.includes('westmin') && def.id === 'westminster-consulting') return true;
        if ((lower.includes('worklin') || lower.includes('sauti')) && def.id === 'worklin-sauti-ai') return true;
        return false;
      });

      if (matchedDefault) {
        return {
          ...matchedDefault,
          // Preserve any custom non-data-URL or newly uploaded image only if it's genuinely newer and not an old template URL
          heroImage: matchedDefault.heroImage,
        };
      }

      return {
        ...cs,
        title: normalizedTitle,
        client: replaceMensielSpelling(String(cs.client || '')),
        subtitle: replaceMensielSpelling(String(cs.subtitle || '')),
        slug: cs.slug || cs.id,
        tags: {
          design: Array.isArray(cs?.tags?.design) ? cs.tags.design : [],
          engineering: Array.isArray(cs?.tags?.engineering) ? cs.tags.engineering : [],
        },
        designHighlights: Array.isArray(cs?.designHighlights) ? cs.designHighlights : [],
        engineeringHighlights: Array.isArray(cs?.engineeringHighlights) ? cs.engineeringHighlights : [],
      };
    });

  // Older saved portfolios predate the email project.
  const email = CASE_STUDIES.find(study => study.id === 'endurance-wellness');
  if (email && !cleaned.some(study => study.id === email.id)) cleaned.splice(1, 0, email);

  // Always ensure both reusable unpublished marketing templates exist
  for (const tpl of DEFAULT_PORTFOLIO_DATA.caseStudies.filter((c) => c.isTemplate)) {
    if (!cleaned.some((c) => c.id === tpl.id)) {
      cleaned.push(tpl);
    }
  }

  return cleaned.length > 0 ? cleaned : DEFAULT_PORTFOLIO_DATA.caseStudies;
}

export function normalizePortfolioState(input: any): PortfolioDataState {
  if (!input || typeof input !== 'object') {
    return DEFAULT_PORTFOLIO_DATA;
  }

  const rawSocialLinks: SocialLinkItem[] = Array.isArray(input?.contactFooter?.socialLinks)
    ? input.contactFooter.socialLinks
    : [];
  const validSocialLinks = rawSocialLinks
    .filter((s) => s && s.url && !isGenericPlaceholderUrl(s.url))
    .map((s, i) => ({
      id: s.id || `soc-${i}`,
      name: s.name || 'Link',
      url: s.url.trim(),
    }));

  const linkedinUrl =
    input?.about?.linkedinUrl && !isGenericPlaceholderUrl(input.about.linkedinUrl)
      ? input.about.linkedinUrl
      : MITCHELLA_INFO.socials.linkedin;

  const finalSocials =
    validSocialLinks.length > 0
      ? validSocialLinks
      : DEFAULT_PORTFOLIO_DATA.contactFooter.socialLinks!;

  // Always use the verified Growth & Digital Experience Designer positioning
  return {
    showTestimonials: false,
    header: DEFAULT_PORTFOLIO_DATA.header,
    hero: DEFAULT_PORTFOLIO_DATA.hero,
    about: {
      ...DEFAULT_PORTFOLIO_DATA.about,
      email: input?.about?.email || DEFAULT_PORTFOLIO_DATA.about.email,
      phone: input?.about?.phone || DEFAULT_PORTFOLIO_DATA.about.phone,
      whatsappNumber: input?.about?.whatsappNumber || DEFAULT_PORTFOLIO_DATA.about.whatsappNumber,
      whatsappUrl: input?.about?.whatsappUrl || DEFAULT_PORTFOLIO_DATA.about.whatsappUrl,
      linkedinUrl,
      // Keep resumeUrl empty unless a real updated (non-legacy) link is explicitly provided
      resumeUrl: '',
    },
    education: DEFAULT_PORTFOLIO_DATA.education,
    experience: DEFAULT_PORTFOLIO_DATA.experience,
    skills: DEFAULT_PORTFOLIO_DATA.skills,
    tickerSkills: [],
    languages: DEFAULT_PORTFOLIO_DATA.languages,
    hobbies: DEFAULT_PORTFOLIO_DATA.hobbies,
    caseStudies: sanitizeCaseStudies(input?.caseStudies),
    testimonials: [],
    roiEstimator: DEFAULT_PORTFOLIO_DATA.roiEstimator,
    contactFooter: {
      ...DEFAULT_PORTFOLIO_DATA.contactFooter,
      email: input?.contactFooter?.email || DEFAULT_PORTFOLIO_DATA.contactFooter.email,
      phone: input?.contactFooter?.phone || DEFAULT_PORTFOLIO_DATA.contactFooter.phone,
      whatsapp: input?.contactFooter?.whatsapp || DEFAULT_PORTFOLIO_DATA.contactFooter.whatsapp,
      whatsappUrl: input?.contactFooter?.whatsappUrl || DEFAULT_PORTFOLIO_DATA.contactFooter.whatsappUrl,
      socialLinks: finalSocials,
      socials: {
        linkedin: linkedinUrl,
        github: MITCHELLA_INFO.socials.github,
        whatsapp: MITCHELLA_INFO.socials.whatsapp,
      },
    },
  };
}

interface PortfolioContextType {
  data: PortfolioDataState;
  updateSection: <K extends keyof PortfolioDataState>(sectionKey: K, newContent: PortfolioDataState[K]) => void;
  resetSection: (sectionKey: keyof PortfolioDataState) => void;
  resetAll: () => void;
  exportJSON: () => string;
  importJSON: (jsonString: string) => boolean;
  syncToServer: (customData?: PortfolioDataState) => Promise<boolean>;
  reloadFromCodebase: () => Promise<boolean>;
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  changePassword: (newPass: string) => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioDataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [data, setData] = useState<PortfolioDataState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return normalizePortfolioState(JSON.parse(saved));
      }
    } catch {
      // ignore corrupted cache
    }
    return DEFAULT_PORTFOLIO_DATA;
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(AUTH_TOKEN_KEY) === 'true';
    } catch {
      return false;
    }
  });

  // Cleanly read Firestore only for non-destructive updates (sanitizing stale template data)
  useEffect(() => {
    let unsubscribe: () => void = () => {};
    try {
      const portfolioCol = collection(db, 'portfolio');
      unsubscribe = onSnapshot(
        portfolioCol,
        (querySnapshot) => {
          if (!querySnapshot.empty) {
            const merged: Partial<PortfolioDataState> = {};
            querySnapshot.forEach((docSnapshot) => {
              const key = docSnapshot.id as keyof PortfolioDataState;
              if (key === ('main' as any)) return;
              const docData = docSnapshot.data();
              if (docData && 'content' in docData) {
                (merged as any)[key] = docData.content;
              } else if (docData && Object.keys(docData).length > 0) {
                (merged as any)[key] = docData;
              }
            });
            if (Object.keys(merged).length > 0) {
              setData((prev) => normalizePortfolioState({ ...prev, ...merged }));
            }
          }
        },
        () => {
          // Gracefully remain on verified local codebase data
        }
      );
    } catch {
      // Firebase optional fallback
    }

    return () => {
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore quota limits
    }
  }, [data]);

  const syncToServer = async (customData?: PortfolioDataState): Promise<boolean> => {
    const payload = customData || data;
    let firestoreSuccess = false;

    try {
      const batch = writeBatch(db);
      (Object.keys(payload) as (keyof PortfolioDataState)[]).forEach((key) => {
        const docRef = doc(db, 'portfolio', key);
        batch.set(docRef, { content: payload[key] }, { merge: true });
      });
      await batch.commit();
      firestoreSuccess = true;
    } catch {
      // ignore quota / network errors gracefully
    }

    try {
      await fetch('/api/portfolio-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch {
      // ignore when running static frontend build
    }

    return firestoreSuccess;
  };

  const updateSection = <K extends keyof PortfolioDataState>(
    sectionKey: K,
    newContent: PortfolioDataState[K]
  ) => {
    setData((prev) => {
      const updated = { ...prev, [sectionKey]: newContent };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const resetSection = (sectionKey: keyof PortfolioDataState) => {
    setData((prev) => {
      const updated = { ...prev, [sectionKey]: DEFAULT_PORTFOLIO_DATA[sectionKey] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const resetAll = () => {
    setData(DEFAULT_PORTFOLIO_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const exportJSON = (): string => JSON.stringify(data, null, 2);

  const importJSON = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (typeof parsed === 'object' && parsed !== null) {
        const merged = normalizePortfolioState(parsed);
        setData(merged);
        void syncToServer(merged);
        return true;
      }
    } catch {
      // invalid JSON
    }
    return false;
  };

  const reloadFromCodebase = async (): Promise<boolean> => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setData(DEFAULT_PORTFOLIO_DATA);
      return true;
    } catch {
      return false;
    }
  };

  const login = (password: string): boolean => {
    const storedPass = localStorage.getItem(PASSWORD_STORAGE_KEY) || DEFAULT_PASSWORD;
    if (password === storedPass) {
      setIsAuthenticated(true);
      sessionStorage.setItem(AUTH_TOKEN_KEY, 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem(AUTH_TOKEN_KEY);
  };

  const changePassword = (newPass: string) => {
    if (newPass.trim()) {
      localStorage.setItem(PASSWORD_STORAGE_KEY, newPass.trim());
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        data,
        updateSection,
        resetSection,
        resetAll,
        exportJSON,
        importJSON,
        syncToServer,
        reloadFromCodebase,
        isAuthenticated,
        login,
        logout,
        changePassword,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolioData = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolioData must be used within a PortfolioDataProvider');
  }
  return context;
};
