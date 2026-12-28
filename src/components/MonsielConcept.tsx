export function MonsielConcept() {
  return (
    <div className="concept">
      <h2>Launch campaign concept</h2>
      <p>Two sample designs for Monsiel, from a social ad to a welcome email.</p>
      <div className="concept-pair">
        <figure>
          <figcaption>Social ad · Concept</figcaption>
          <div className="ad-copy">
            <small>Monsiel</small>
            <strong>What about the days <em>between</em> periods?</strong>
            <img src="/images/journey-convert.jpg" loading="lazy" alt="" />
            <span>track. reflect. nourish.</span>
          </div>
        </figure>
        <figure>
          <figcaption>Welcome email · Concept</figcaption>
          <div className="email-copy">
            <small>Monsiel</small>
            <img src="/images/about-craft.jpg" loading="lazy" alt="" />
            <strong>Start with one line.</strong>
            <p>Welcome to Monsiel. If you’re wondering where to begin, open The Mirror and finish this thought.</p>
            <em>Today, I noticed…</em>
            <p>Keep it short or write a whole page. It’s yours to come back to.</p>
            <span>Open The Mirror</span>
          </div>
        </figure>
      </div>
    </div>
  );
}
