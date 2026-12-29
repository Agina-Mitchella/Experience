import { ArrowUpRight, ArrowDown } from 'lucide-react';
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

export function SelectedWorkSection({ caseStudies, onOpenCaseStudy }: {
  caseStudies: CaseStudy[];
  onOpenCaseStudy: (study: CaseStudy) => void;
}) {
  return (
    <section id="work" className="wrap section-space" tabIndex={-1} aria-labelledby="work-title">
      <div className="work-heading">
        <h2 id="work-title">Projects</h2>
        <a href="#campaigns" onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          const campaigns = document.getElementById('campaigns');
          campaigns?.focus({ preventScroll: true });
          campaigns?.scrollIntoView({ block: 'start' });
        }}>Email case studies <ArrowDown size={16} aria-hidden="true" /></a>
      </div>
      <div className="work-grid" id="project-list">
        {caseStudies.map(study => (
          <a className="project" key={study.id}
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
    </section>
  );
}
