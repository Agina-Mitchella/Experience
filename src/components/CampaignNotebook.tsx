import { lazy, Suspense, useEffect, useState } from 'react';
import { Download, Plus } from 'lucide-react';
import campaigns from '../data/campaigns.json';
import './CampaignNotebook.css';

function selectedId() {
  const id = new URLSearchParams(window.location.search).get('campaign');
  return campaigns.find(project => project.id === id)?.id;
}

const StudyReader = lazy(() => import('./StudyReader'));

function downloadUrl(id: string) {
  return '/work-samples/mitchella-agina-' + id + '.pdf?edition=full';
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

  function toggle(id: string, returnFocus = false) {
    const next = active === id ? undefined : id;
    setActive(next);
    const url = new URL(window.location.href);
    if (next) url.searchParams.set('campaign', next);
    else url.searchParams.delete('campaign');
    url.hash = 'campaigns';
    if (next || returnFocus) {
      requestAnimationFrame(() => {
        const article = document.getElementById('campaign-' + id);
        if (returnFocus) article?.querySelector('button')?.focus({ preventScroll: true });
        article?.scrollIntoView({ block: 'start', behavior: 'instant' });
      });
    }
    if (url.protocol === 'https:' || url.protocol === 'http:') {
      window.history.replaceState(window.history.state, '', url);
    }
  }

  return (
    <section className="wrap section-space notebook" id="campaigns" tabIndex={-1} aria-labelledby="notebook-title">
      <h2 id="notebook-title">Email &amp; Klaviyo case studies</h2>
      <p>Open a project to read every page. Results reflect the work of the team.</p>
      {campaigns.map(project => (
        <article key={project.id} id={'campaign-' + project.id} className="campaign">
          <div className="campaign-row">
            <button type="button" aria-expanded={active === project.id} aria-controls={'story-' + project.id}
              onClick={() => toggle(project.id)}>
              <img src={project.id === 'email-design' ? '/images/journey-retain.jpg' : '/work-samples/' + project.id + '.webp'} width="64" height="64" alt="" loading="lazy" />
              <strong>{project.brand}</strong>
              <span>{project.topic} · {project.pages} pages</span>
              <Plus size={20} aria-hidden="true" />
            </button>
            <a href={downloadUrl(project.id)} download
              aria-label={'Download ' + project.brand + ' PDF'}>
              PDF <Download size={16} aria-hidden="true" />
            </a>
          </div>
          <div id={'story-' + project.id} hidden={active !== project.id}>
            {active === project.id && (
              <Suspense fallback={<p role="status">Opening case study…</p>}>
                <StudyReader url={downloadUrl(project.id)} title={project.brand}
                  chapters={project.chapters} onClose={() => toggle(project.id, true)} />
              </Suspense>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
