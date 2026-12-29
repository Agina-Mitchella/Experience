import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ArrowUpRight, X } from 'lucide-react';
import campaigns from '../data/campaigns.json';
import './CampaignNotebook.css';

function initialProject() {
  const id = new URLSearchParams(window.location.search).get('campaign');
  return Math.max(0, campaigns.findIndex(project => project.id === id));
}

export function CampaignNotebook() {
  const [position, setPosition] = useState(initialProject);
  const current = campaigns[position];
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.location.hash === '#campaigns') {
      section.current?.scrollIntoView({ behavior: 'instant' });
    }
    const restore = () => setPosition(initialProject());
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);

  function selectProject(next: number) {
    setPosition(next);
    const url = new URL(window.location.href);
    url.searchParams.set('campaign', campaigns[next].id);
    url.hash = 'campaigns';
    window.history.replaceState(window.history.state, '', url);
  }

  return (
    <section className="wrap section-space notebook" id="campaigns" ref={section} aria-labelledby="notebook-title">
      <div className="notebook-heading">
        <div>
          <h2 id="notebook-title">Email &amp; Klaviyo</h2>
          <p>Seven team projects I’ve reimagined with new copy and illustrations.</p>
        </div>
        <label className="campaign-choice">
          <span className="sr-only">Choose a campaign</span>
          <select value={position} onChange={e => selectProject(Number(e.currentTarget.value))}
            aria-controls="campaign-preview">
            {campaigns.map((project, i) => (
              <option key={project.id} value={i}>{project.brand}</option>
            ))}
          </select>
          <ChevronDown size={18} aria-hidden="true" />
        </label>
      </div>
      <article className="notebook-grid" id="campaign-preview" aria-live="polite" aria-atomic="true">
        <div className="notebook-preview" style={{ backgroundColor: current.color }}>
          <figure>
            <figcaption>{current.brand} · {current.format}</figcaption>
            <img src={'/work-samples/' + current.id + '.webp'} loading="lazy" width="190" height="190" alt="" />
            <h3>{current.headline}</h3>
            <p>{current.copy}</p>
            {current.id === 'truly-beauty' && (
              <div className="sample-field"><X size={18} aria-hidden="true" />Email address</div>
            )}
            {current.tags ? current.tags.map(([name, value]) =>
              <code key={name}>{name} <b>{value}</b></code>
            ) : <span>{current.action}</span>}
          </figure>
        </div>
        <div className="campaign-story">
          <h3>{current.topic}</h3>
          <p>{current.brief}</p>
          <h4>My approach</h4>
          <p>{current.decision}</p>
          <h4>{current.tags ? 'How I’d check it' : 'What I’d measure'}</h4>
          <p>{current.test}</p>
          <a href={'/work-samples/mitchella-agina-' + current.id + '.pdf'} target="_blank" rel="noopener noreferrer"
            aria-label={'Open ' + current.brand + ' as a PDF in a new tab'} className="text-link">
            View PDF <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </article>
    </section>
  );
}
