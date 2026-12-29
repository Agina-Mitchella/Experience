import { ArrowDown } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="top" className="wrap introduction">
      <div>
        <p className="hand">Hi, I’m Mitchella!</p>
        <h1>Web &amp; email<br/><em>designer.</em></h1>
        <p className="intro-copy">I design websites, write Klaviyo emails and create ads for brands that sell online.</p>
        <button type="button" className="pill" aria-controls="work" onClick={() => {
          const work = document.getElementById('work');
          work?.focus({ preventScroll: true });
          work?.scrollIntoView({ block: 'start' });
        }}>
          Explore my work <ArrowDown size={18} aria-hidden="true" />
        </button>
      </div>
      <img className="studio" src="/images/mitchella-studio.webp" width="1419" height="1108"
        fetchPriority="high" alt="Illustration of a designer sketching beside her laptop, surrounded by flowers and a singing bird." />
    </section>
  );
}
