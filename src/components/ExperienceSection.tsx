import { EDUCATION_ITEMS, TIMELINE_ITEMS } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="history">
      <div className="wrap section-space">
        <h2>Experience</h2>
        {TIMELINE_ITEMS.map(job => (
          <article key={job.id}>
            <div><h3>{job.organization}</h3><span>{job.year}</span></div>
            <div><strong>{job.role}</strong><p>{job.description}</p></div>
          </article>
        ))}
        <details>
          <summary>Education &amp; certifications</summary>
          {EDUCATION_ITEMS.map(edu => (
            <p key={edu.id}>{edu.degree} · {edu.institution} · {edu.year}</p>
          ))}
        </details>
      </div>
    </section>
  );
}
