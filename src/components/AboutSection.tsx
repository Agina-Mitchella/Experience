import { MITCHELLA_INFO, EDUCATION_ITEMS, TIMELINE_ITEMS } from '../data/portfolioData';
import { ChevronDown } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="wrap bio section-space">
      <img loading="lazy" src="/images/mitchella-portrait.jpg" alt={MITCHELLA_INFO.fullName} />
      <div>
        <h2>I write before I design.</h2>
        <p>I’m Mitchella, a designer based in Nairobi. Before I sketch a page or write a subject line, I ask what someone needs to know before they click.</p>
        <p id="expertise">I work in Figma, build responsive sites in React and plan email campaigns in Klaviyo. Away from my desk, I write poetry and crochet.</p>
        <details id="experience">
          <summary>Experience <ChevronDown size={18} aria-hidden="true" /></summary>
          {TIMELINE_ITEMS.map(job => (
            <article key={job.id}>
              <h3>{job.organization}</h3>
              <p>{job.role} · {job.year}</p>
              <p>{job.description}</p>
            </article>
          ))}
        </details>
        <details>
          <summary>Education &amp; certifications <ChevronDown size={18} aria-hidden="true" /></summary>
          {EDUCATION_ITEMS.map(edu => (
            <p key={edu.id}>{edu.degree} · {edu.institution} · {edu.year}</p>
          ))}
        </details>
      </div>
    </section>
  );
}
