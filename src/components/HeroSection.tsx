import { ArrowDown } from 'lucide-react';
import { MITCHELLA_INFO } from '../data/portfolioData';

export function HeroSection() {
  return (
    <section id="top" className="wrap introduction">
      <div>
        <p className="hand">Hi, I’m Mitchella!</p>
        <h1>Growth &amp; digital<br/>experience<br/><em>designer.</em></h1>
        <p className="intro-copy">{MITCHELLA_INFO.tagline}</p>
        <div className="hero-links">
          <a href="#work" className="pill">View my work <ArrowDown size={18} /></a>
          <a href="#campaigns" className="text-link">Email &amp; Klaviyo</a>
        </div>
      </div>
      <img className="studio" src="/images/mitchella-studio.webp" width="1419" height="1108"
        fetchPriority="high" alt="Illustration of a designer sketching beside her laptop, surrounded by flowers and a singing bird." />
    </section>
  );
}
