import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import campaigns from '../data/campaigns.json';
import './CampaignNotebook.css';

export function CampaignNotebook() {
  const [current, setCurrent] = useState(campaigns[0]);
  const position = campaigns.indexOf(current);

  function selectProject(index: number) {
    const next = campaigns[index];
    setCurrent(next);
    document.getElementById('preview-' + next.id)?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  return (
    <section className="notebook" id="campaigns" aria-labelledby="notebook-title">
      <h2 id="notebook-title">Email &amp; Klaviyo</h2>
      <p>I revisited seven team projects to show how I approach email design, copy and customer journeys. Each preview is a new concept.</p>
      <div className="notebook-controls">
        <button type="button" disabled={position === 0} onClick={() => selectProject(position - 1)} aria-label="Previous project">
          <ArrowLeft size={20} aria-hidden="true" />
        </button>
        {position + 1} / {campaigns.length}
        <button type="button" disabled={position === campaigns.length - 1} onClick={() => selectProject(position + 1)} aria-label="Next project">
          <ArrowRight size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="notebook-grid">
        <div className="notebook-index" role="group" aria-label="Choose a project to preview">
          {campaigns.map((campaign, index) => (
            <button key={campaign.id} id={'preview-' + campaign.id} type="button" aria-pressed={current === campaign}
              aria-controls="campaign-preview" onClick={() => selectProject(index)}>
              <img src={'/work-samples/' + campaign.id + '.webp'} loading="lazy" width="64" height="64" alt="" />
              <span><strong>{campaign.brand}</strong>{campaign.topic}</span>
              <ArrowRight size={22} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="notebook-preview" id="campaign-preview" aria-live="polite" aria-atomic="true"
          style={{ backgroundColor: current.color }}>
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
          <a href={'/work-samples/mitchella-agina-' + current.id + '.pdf'} target="_blank" rel="noopener noreferrer"
            aria-label={'View ' + current.brand + ' case study (PDF, opens in a new tab)'}>
            View case study (PDF) <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
