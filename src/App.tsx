import React, { useState, useEffect } from 'react';
import { CaseStudy } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { CampaignNotebook } from './components/CampaignNotebook';
import { AboutSection } from './components/AboutSection';

import { ContactSection } from './components/ContactSection';
import { CaseStudyPage } from './components/CaseStudyPage';

import { usePortfolioData } from './context/PortfolioContext';
import { MITCHELLA_INFO } from './data/portfolioData';

const AdminDashboard = React.lazy(() => import('./components/admin/AdminDashboard').then(m => ({default: m.AdminDashboard})));
const BookingModal = React.lazy(() => import('./components/BookingModal').then(m => ({default: m.BookingModal})));

function parseRoute() {
  if (typeof window === 'undefined') return { type: 'home' as const };
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  const search = window.location.search.toLowerCase();

  if (
    path === '/admin' ||
    path.startsWith('/admin/') ||
    hash === '#admin' ||
    search.includes('admin=true') ||
    search.includes('admin=1')
  ) {
    return { type: 'admin' as const };
  }

  const workMatch = window.location.pathname.match(/^\/work\/([^/]+)\/?$/i);
  if (workMatch && workMatch[1]) {
    return { type: 'case-study' as const, slug: decodeURIComponent(workMatch[1]) };
  }

  return { type: 'home' as const };
}

export default function App() {
  const { data } = usePortfolioData();
  const caseStudies = data.caseStudies.filter(study => !study.isTemplate);

  const [route, setRoute] = useState(parseRoute);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Sync browser back/forward navigation and Cmd/Ctrl+Shift+A admin shortcut
  useEffect(() => {
    const handleLocation = () => setRoute(parseRoute());
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        setRoute((prev) => {
          if (prev.type === 'admin') {
            window.history.pushState(null, '', '/');
            return { type: 'home' };
          }
          window.history.pushState(null, '', '/admin');
          return { type: 'admin' };
        });
      }
    };

    window.addEventListener('popstate', handleLocation);
    window.addEventListener('hashchange', handleLocation);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('popstate', handleLocation);
      window.removeEventListener('hashchange', handleLocation);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const activeCaseStudy: CaseStudy | undefined =
    route.type === 'case-study'
      ? caseStudies.find(
          (cs) => (cs.slug || cs.id).toLowerCase() === route.slug.toLowerCase()
        )
      : undefined;

  // Dynamic document title & meta description per view
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (route.type === 'case-study' && activeCaseStudy) {
      document.title = `${activeCaseStudy.title} — Case Study | Mitchella Agina`;
      if (metaDesc) {
        metaDesc.setAttribute('content', activeCaseStudy.summaryObjective || activeCaseStudy.subtitle);
      }
    } else if (route.type === 'admin') {
      document.title = 'Portfolio Admin | Mitchella Agina';
    } else {
      document.title = 'Mitchella Agina — Growth & Digital Experience Designer';
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Portfolio of Mitchella Agina, a Growth & Digital Experience Designer combining UX/UI, web design, e-commerce, lifecycle email marketing, and front-end development.'
        );
      }
    }
  }, [route, activeCaseStudy]);

  const navigateHome = (sectionId?: string) => {
    const home = new URL('/', window.location.origin);
    home.hash = sectionId || '';
    window.history.pushState(null, '', home);
    setRoute({ type: 'home' });
    setTimeout(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'auto' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 60);
  };

  const openCaseStudy = (study: CaseStudy) => {
    const slug = study.slug || study.id;
    window.history.pushState(null, '', new URL('/work/' + encodeURIComponent(slug), window.location.origin));
    setRoute({ type: 'case-study', slug });
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  if (route.type === 'admin') {
    return <React.Suspense fallback={<p>Opening dashboard…</p>}><AdminDashboard onExit={() => navigateHome()} /></React.Suspense>;
  }

  return (
    <div className="min-h-screen portfolio flex flex-col">
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#182C20] focus:text-[#F7F3EC] focus:rounded-full"
      >
        Skip to main content
      </a>

      <Navbar
        isCaseStudyPage={route.type === 'case-study'}
        onNavigateHome={navigateHome}
      />

      <main id="main-content" className="flex-1">
        {route.type === 'case-study' && activeCaseStudy ? (
          <CaseStudyPage
            study={activeCaseStudy}
            allStudies={caseStudies}
            onBackToWork={() => navigateHome('work')}
            onOpenCampaign={id => {
              const home = new URL('/#campaigns', window.location.origin);
              home.searchParams.set('campaign', id);
              window.history.pushState(null, '', home);
              setRoute({ type: 'home' });
            }}
            onSelectStudy={openCaseStudy}
            onGetInTouch={() => navigateHome('contact')}
          />
        ) : route.type === 'case-study' && !activeCaseStudy ? (
          <section className="max-w-3xl mx-auto px-5 sm:px-8 py-24 text-center space-y-5">
            <p className="font-mono text-xs text-[#A8335B]">Case study not found</p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#182C20]">
              This project URL does not exist.
            </h1>
            <p className="text-sm sm:text-base text-[#46584D]">
              Head back to Selected Work to browse published case studies.
            </p>
            <button
              type="button"
              onClick={() => navigateHome('work')}
              className="px-5 py-2.5 bg-[#182C20] hover:bg-[#A8335B] text-[#F7F3EC] text-sm font-medium rounded-full transition-colors cursor-pointer"
            >
              Browse Selected Work
            </button>
          </section>
        ) : (
          <>
            <HeroSection />
            <SelectedWorkSection
              caseStudies={caseStudies}
              onOpenCaseStudy={openCaseStudy}
            />
            <CampaignNotebook />
            <AboutSection />
            <ContactSection onOpenBooking={() => setIsBookingOpen(true)} />
          </>
        )}
      </main>

      <footer className="wrap site-footer">
        <span>© {new Date().getFullYear()} {MITCHELLA_INFO.name}</span>
        <div>
          <a href={MITCHELLA_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={MITCHELLA_INFO.socials.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </footer>

      {isBookingOpen && (
        <React.Suspense fallback={<p role="status">Opening calendar…</p>}>
          <BookingModal isOpen onClose={() => setIsBookingOpen(false)} />
        </React.Suspense>
      )}
    </div>
  );
}
