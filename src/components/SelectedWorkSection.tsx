import { useRef } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { CaseStudy } from '../types';

export function ProjectArt({ study }: { study: CaseStudy }) {
  if (study.id === 'monsiel') return (
    <div className="monsiel-art" aria-hidden="true">
      <img src="/images/journey-attract.jpg" alt="" loading="lazy" />
      <strong>Monsiel</strong><span>track. reflect. nourish.</span>
    </div>
  );
  if (study.id === 'endurance-wellness') return (
    <div className="mail-art">
      <img src="/images/journey-retain.jpg" alt="Illustration of flowers spilling out of an envelope" loading="lazy" />
    </div>
  );
  return <img src={study.heroImage} alt="" loading="lazy" />;
}

export function SelectedWorkSection({ caseStudies, onOpenCaseStudy, expanded, setExpanded }: {
  caseStudies: CaseStudy[];
  onOpenCaseStudy: (study: CaseStudy) => void;
  expanded: boolean;
  setExpanded: (expanded: boolean) => void;
}) {
  const firstExtra = useRef<HTMLAnchorElement>(null);
  const featured = ['sol-ecommerce', 'endurance-wellness'];
  const projects = [...caseStudies].sort((a, b) =>
    Number(featured.includes(b.id)) - Number(featured.includes(a.id)));
  const visible = expanded ? projects : projects.slice(0, 2);

  return (
    <section id="work" className="wrap section-space">
      <h2>Selected work</h2>
      <div className="work-grid" id="project-list">
        {visible.map((study, i) => (
          <a className="project" key={study.id} ref={i === 2 ? firstExtra : null}
            href={'/work/' + encodeURIComponent(study.slug || study.id)}
            onClick={e => {
              if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              onOpenCaseStudy(study);
            }}>
            <div className="cover" data-study={study.id}><ProjectArt study={study} /></div>
            <div className="project-name"><h3>{study.title}</h3><ArrowUpRight aria-hidden="true"/></div>
            <p>{study.subtitle}</p>
          </a>
        ))}
      </div>
      {projects.length > 2 && (
        <button type="button" className="expand-work" aria-expanded={expanded} aria-controls="project-list"
          onClick={() => {
            setExpanded(!expanded);
            requestAnimationFrame(() => {
              if (!expanded) {
                firstExtra.current?.focus({ preventScroll: true });
                firstExtra.current?.scrollIntoView({ block: 'nearest' });
              } else {
                document.getElementById('work')?.scrollIntoView();
              }
            });
          }}>
          {expanded ? 'Show fewer projects' : 'More projects'}
          <ChevronDown size={18} aria-hidden="true" />
        </button>
      )}
    </section>
  );
}
