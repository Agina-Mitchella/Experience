import React, { useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioContext';

interface NavbarProps {
  isCaseStudyPage?: boolean;
  onNavigateHome?: (sectionId?: string) => void;
}

export function Navbar({ isCaseStudyPage, onNavigateHome }: NavbarProps) {
  const { data } = usePortfolioData();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  function follow(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    setOpen(false);
    if (isCaseStudyPage && onNavigateHome) {
      event.preventDefault();
      onNavigateHome(id);
      return;
    }
    const section = document.getElementById(id);
    if (section) {
      event.preventDefault();
      section.focus({ preventScroll: true });
      section.scrollIntoView({ block: 'start' });
    }
  }

  return (
    <header className="masthead" onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
    }}>
      <div className="wrap mast-inner">
        <a className="signature" href={isCaseStudyPage ? '/#top' : '#top'} onClick={e => follow(e,'top')}>
          <img src="/bloom.svg" width="36" height="36" alt="" />
          {data.header.name}
        </a>
        <button type="button" ref={toggle} className="nav-toggle" aria-controls="menu"
          aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav aria-label="Main" id="menu" data-open={open}>
          {data.header.navLinks.filter(link => link.id !== 'contact').map(({id,label}) =>
            <a key={id} href={(isCaseStudyPage ? '/' : '') + '#' + id} onClick={e => follow(e,id)}>{label}</a>
          )}
          <a className="pill" href={isCaseStudyPage ? '/#contact' : '#contact'} onClick={e => follow(e,'contact')}>Let’s talk <ArrowUpRight size={18}/></a>
        </nav>
      </div>
    </header>
  );
}
