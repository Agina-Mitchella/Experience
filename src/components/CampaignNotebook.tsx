import { useEffect, useState } from 'react';
import { Download, Plus, X } from 'lucide-react';
import campaigns from '../data/campaigns.json';
import './CampaignNotebook.css';

function selectedId() {
  const id = new URLSearchParams(window.location.search).get('campaign');
  return campaigns.find(project => project.id === id)?.id;
}

function CampaignStory({ project }: { project: typeof campaigns[number] }) {
  return (
    <div className="notebook-grid">
      <div className="notebook-preview" style={{ backgroundColor: project.color }}>
        <figure>
          <figcaption>{project.brand} · {project.format}</figcaption>
          <img src={'/work-samples/' + project.id + '.webp'} loading="lazy" width="190" height="190" alt="" />
          <h3>{project.headline}</h3>
          <p>{project.copy}</p>
          {project.id === 'truly-beauty' && (
            <div className="sample-field"><X size={18} aria-hidden="true" />Email address</div>
          )}
          {project.tags ? project.tags.map(([name, value]) =>
            <code key={name}>{name} <b>{value}</b></code>
          ) : <span>{project.action}</span>}
        </figure>
      </div>
      <div className="campaign-story">
        <h3>{project.topic}</h3>
        <p>{project.brief}</p>
        <h4>My approach</h4>
        <p>{project.decision}</p>
        <h4>{project.tags ? 'How I’d check it' : 'What I’d measure'}</h4>
        <p>{project.test}</p>
      </div>
    </div>
  );
}

export function CampaignNotebook() {
  const [active, setActive] = useState(selectedId);

  useEffect(() => {
    const restore = () => {
      const id = selectedId();
      setActive(id);
      if (window.location.hash === '#campaigns') {
        requestAnimationFrame(() => {
          document.getElementById(id ? 'campaign-' + id : 'campaigns')?.scrollIntoView({ behavior: 'instant' });
        });
      }
    };
    restore();
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);

  function toggle(id: string) {
    const next = active === id ? undefined : id;
    setActive(next);
    const url = new URL(window.location.href);
    if (next) url.searchParams.set('campaign', next);
    else url.searchParams.delete('campaign');
    url.hash = 'campaigns';
    if (next) {
      requestAnimationFrame(() => {
        document.getElementById('campaign-' + id)?.scrollIntoView({ block: 'start' });
      });
    }
    if (url.protocol === 'https:' || url.protocol === 'http:') {
      window.history.replaceState(window.history.state, '', url);
    }
  }

  return (
    <section className="wrap section-space notebook" id="campaigns" tabIndex={-1} aria-labelledby="notebook-title">
      <h2 id="notebook-title">Email &amp; Klaviyo case studies</h2>
      <p>Seven collaborative projects with new copy and illustrations. Tap a title to read the case study.</p>
      {campaigns.map(project => (
        <article key={project.id} id={'campaign-' + project.id} className="campaign">
          <div className="campaign-row">
            <button type="button" aria-expanded={active === project.id} aria-controls={'story-' + project.id}
              onClick={() => toggle(project.id)}>
              <img src={'/work-samples/' + project.id + '.webp'} width="64" height="64" alt="" loading="lazy" />
              <strong>{project.brand}</strong>
              <span>{project.topic}</span>
              <Plus size={20} aria-hidden="true" />
            </button>
            <a href={'/work-samples/mitchella-agina-' + project.id + '.pdf'} download
              aria-label={'Download ' + project.brand + ' PDF'}>
              PDF <Download size={16} aria-hidden="true" />
            </a>
          </div>
          <div id={'story-' + project.id} hidden={active !== project.id}>
            <CampaignStory project={project} />
          </div>
        </article>
      ))}
    </section>
  );
}
