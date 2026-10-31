import type { Metadata } from 'next';
import { process } from '../../../content';
import { PathScene, WorldsScene } from '../../../components/site/scenes';

export const metadata: Metadata = { title: { absolute: 'About | INDE DIGITAL' } };

const sectors = ['Agriculture & agri-inputs', 'Pharma & life sciences', 'B2B', 'D2C', 'Technology', 'Education', 'Professional services'];

export default function AboutPage() {
  return (
    <>
      <header className="intro">
        <p className="eyebrow">About</p>
        <h1>Make something that moves.</h1>
        <p className="lede">Great digital work shouldn’t just look good. It should move a brand, a conversation, a customer, a pipeline, a business.</p>
      </header>
      <section className="band">
        <div className="split">
          <div className="creative-slot">
            <WorldsScene />
          </div>
          <div className="prose">
            <p>INDE is a digital growth partner connecting brand strategy, creative production, performance marketing and purposeful automation.</p>
            <p>We help businesses define their position, build consistent campaigns, reach the right people and connect enquiries to useful follow-up.</p>
            <p>A clear brand, relevant content, a considered conversion journey and connected systems should work towards the same business goal.</p>
          </div>
        </div>
      </section>
      <section className="band" style={{ background: 'white' }}>
        <h2>How the work moves.</h2>
        <div className="creative-slot journey-slot" style={{ minHeight: 280, margin: '28px 0 36px' }}>
          <PathScene />
        </div>
        <div className="steps">
          {process.map((step, index) => (
            <article key={step.title}>
              <span>0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="band">
        <p className="eyebrow">Sectors</p>
        <h2>The context changes. The questions stay sharp.</h2>
        <div className="sectors">
          {sectors.map((sector) => (
            <span key={sector}>{sector}</span>
          ))}
        </div>
        <p className="lede">These are audience contexts, not claims of completed client engagements.</p>
      </section>
    </>
  );
}
