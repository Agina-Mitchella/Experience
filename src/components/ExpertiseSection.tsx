import { EXPERTISE_STAGES } from '../data/portfolioData';

const services = {
  attract: ['Ads & copywriting', 'I write headlines and design social ads around one clear idea, from the first line to the call to action.'],
  convert: ['Web & product design', 'I map out user flows in Figma and build responsive websites, landing pages and online stores.'],
  retain: ['Email marketing', 'I write, design and schedule emails in Klaviyo, from welcome flows to newsletters and seasonal offers.'],
};

export function ExpertiseSection() {
  return (
    <section id="expertise" className="services">
      <div className="wrap section-space">
        <h2>What I do</h2>
        <div className="services-grid">
          {EXPERTISE_STAGES.map(stage => (
            <div key={stage.id}>
              <img loading="lazy" src={stage.illustration} alt=""/>
              <h3>{services[stage.id][0]}</h3>
              <p>{services[stage.id][1]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
