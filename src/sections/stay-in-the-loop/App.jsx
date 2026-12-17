'use client';

import cloud from './assets/cloud.png';
import instagram from './assets/instagram.svg';
import linkedin from './assets/linkedin.svg';
import { socialProfiles } from '../../social';

const icons = { instagram, linkedin };

export default function App() {
  return <div className="section-frame">
    <section className="community-section" aria-labelledby="community-title">
      <header className="section-heading">
        <h2 id="community-title">Stay in the loop</h2>
        <p>Follow INDE Digital for a look inside the studio, from first sketches to launch day.</p>
      </header>
      <div className="card-stage">
        <div className="cloud cloud-top" aria-hidden="true"><img src={cloud.src} alt="" /></div>
        <div className="community-grid">
          {socialProfiles.map((community) => <a key={community.theme} href={community.href} target="_blank" rel="noopener noreferrer" draggable="false">
            <article className={`community-card ${community.theme}`}>
              <div className="paper" aria-hidden="true" />
              <div className="social-icon"><img src={icons[community.theme].src} alt={community.platform} draggable="false" /></div>
              <div className="card-copy"><h4>{community.name}</h4><p>{community.description}</p></div>
            </article>
          </a>)}
        </div>
        <div className="cloud cloud-bottom" aria-hidden="true"><img src={cloud.src} alt="" /></div>
      </div>
    </section>
  </div>;
}
