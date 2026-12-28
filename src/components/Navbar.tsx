import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioContext';

interface NavbarProps {
  isCaseStudyPage?: boolean;
  onNavigateHome?: (sectionId?: string) => void;
}

const DEFAULT_NAV_LINKS = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'expertise', label: 'Expertise', href: '#expertise' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ isCaseStudyPage = false, onNavigateHome }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data } = usePortfolioData();
  const displayName = data?.header?.name || 'Mitchella Agina';
  const navLinks = DEFAULT_NAV_LINKS;

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const sectionId = href.replace('#', '');
    setMobileMenuOpen(false);

    if (isCaseStudyPage && onNavigateHome) {
      onNavigateHome(sectionId);
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F7F3EC]/95 backdrop-blur-sm border-b border-[#182C20]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single wordmark element */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            if (onNavigateHome) {
              onNavigateHome();
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="font-display text-xl font-semibold tracking-tight text-[#182C20] hover:text-[#A8335B] transition-colors whitespace-nowrap shrink-0"
        >
          {displayName}
        </a>

        {/* Zone 2: Clean single-line text navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navLinks.map((nav) => (
            <a
              key={nav.id}
              href={isCaseStudyPage ? `/${nav.href}` : nav.href}
              onClick={(e) => handleLinkClick(e, nav.href)}
              className="text-sm font-medium text-[#46584D] hover:text-[#182C20] editorial-underline transition-colors whitespace-nowrap shrink-0"
            >
              {nav.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href={isCaseStudyPage ? '/#contact' : '#contact'}
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="px-5 py-2 bg-[#182C20] hover:bg-[#A8335B] text-[#F7F3EC] text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0"
          >
            Get in touch
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-full text-[#182C20] hover:bg-[#182C20]/6 hover:text-[#A8335B] transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#182C20]/10 bg-[#F7F3EC] px-5 py-4 flex flex-col gap-1"
        >
          {navLinks.map((nav) => (
            <a
              key={nav.id}
              href={isCaseStudyPage ? `/${nav.href}` : nav.href}
              onClick={(e) => handleLinkClick(e, nav.href)}
              className="py-3 text-base font-medium text-[#182C20] border-b border-[#182C20]/8 hover:text-[#A8335B] transition-colors"
            >
              {nav.label}
            </a>
          ))}
          <a
            href={isCaseStudyPage ? '/#contact' : '#contact'}
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="mt-3 py-3 px-5 bg-[#182C20] hover:bg-[#A8335B] text-[#F7F3EC] text-sm font-medium rounded-full text-center transition-colors"
          >
            Get in touch
          </a>
        </nav>
      )}
    </header>
  );
};
