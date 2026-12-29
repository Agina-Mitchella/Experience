import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { CaseStudy } from '../types';
import { CampaignNotebook } from './CampaignNotebook';

const categories = {
  'Web & E-commerce': 'Websites',
  'Digital Products': 'Products',
  'Advertising & Creative': 'Campaigns',
  'Email & Lifecycle': 'Campaigns',
};

function group(study: CaseStudy) {
  if (study.id === 'monsiel') return 'Products';
  return categories[study.category as keyof typeof categories] || study.category;
}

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
  const [filter, setFilter] = useState('All');
  const options = ['All', ...new Set(caseStudies.map(group))];
  const active = options.includes(filter) ? filter : 'All';
  const visible = caseStudies.filter(study => active === 'All' || group(study) === active ||
    (active === 'Campaigns' && study.id === 'monsiel'));

  return (
    <section id="work" className="wrap section-space">
      <div className="work-heading">
        <h2>Selected work</h2>
        <div className="filters" role="group" aria-label="Filter work">
          {options.map(option => (
            <button type="button" key={option} aria-pressed={active === option}
              onClick={() => setFilter(option)}>{option}</button>
          ))}
        </div>
      </div>
      <div className="work-grid">
        {visible.map(study => (
          <a className="project" key={study.id} href={'/work/' + encodeURIComponent(study.slug || study.id)}
            onClick={e => {
              if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              onOpenCaseStudy(study);
            }}>
            <div className="cover" data-study={study.id}><ProjectArt study={study} /></div>
            <div className="project-name"><h3>{study.title}</h3><ArrowUpRight aria-hidden="true"/></div>
            <p>{study.id === 'monsiel' && active === 'Campaigns'
              ? 'Social ad and welcome email · Launch concept'
              : study.subtitle}</p>
          </a>
        ))}
      </div>
      {(active === 'All' || active === 'Campaigns') && <CampaignNotebook />}
    </section>
  );
}
