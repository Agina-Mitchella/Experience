import { MITCHELLA_INFO } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="wrap bio section-space">
      <img loading="lazy" src="/images/mitchella-portrait.jpg" alt={MITCHELLA_INFO.fullName} />
      <div>
        <p className="hand">A little about me</p>
        <h2>I write before I design.</h2>
        <p>I’m Mitchella, a designer based in Nairobi. I often start with a sentence. What would make someone open this email, try this feature or feel ready to place an order?</p>
        <p>That question shapes the words I choose, the screens I sketch in Figma and the websites I build with React.</p>
        <p>Away from my laptop, I’m usually reading, writing poetry or working on a crochet project.</p>
        <a className="text-link" href="#experience">See my experience ↓</a>
      </div>
    </section>
  );
}
