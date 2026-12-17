import type { Metadata } from 'next';
import { Action, Intro } from '../../../components/site/Editorial';
import { StudioAnimation } from '../../../components/site/StudioAnimation';
import '../../../inner.css';

export const metadata: Metadata = {
  title: { absolute: 'About the Studio | INDE Digital' },
  description: 'Meet INDE Digital, an independent studio for brand design, campaigns, custom software and AI automation. See how we approach a brief and work with your team.',
};

export default function AboutPage() {
  return (
    <>
      <Intro label="About the studio" title="Hello, we’re INDE.">
        We’re an independent digital studio. We design brands, run campaigns and build custom software, AI agents and automated workflows.
      </Intro>
      <div className="ed-wrap">
        <StudioAnimation />
        <section className="studio-story ed-section">
          <h2>Bring us the messy version.</h2>
          <div>
            <p>“We’re getting enquiries, but half of them go unanswered.” That’s enough for a first conversation.</p>
            <p>We’ll follow an enquiry from the ad to the inbox with you. Sometimes the fix is as small as sending each request straight to the person who can answer it. Other times, we’ll find the offer itself needs a rethink.</p>
            <p>That’s why we bring design, marketing and software development together. We can work on the part that actually needs attention.</p>
            <Action href="/services/" quiet>Explore our services</Action>
          </div>
        </section>
        <section className="studio-process" aria-labelledby="process-heading">
          <h2 id="process-heading">Working together</h2>
          <ol>
            <li>
              <h3>Set the brief</h3>
              <p>We’ll ask about your customers, your deadline and what you’ve tried. Together we’ll decide what to make, who signs off and how to tell if it worked.</p>
            </li>
            <li>
              <h3>See it take shape</h3>
              <p>You’ll see an early idea while it’s still easy to change. We’ll use your feedback to refine the direction before we produce the full set of materials.</p>
            </li>
            <li>
              <h3>Take the reins</h3>
              <p>We’ll walk you through what we’ve made, from editing a template to checking a campaign report or handling an unusual enquiry.</p>
            </li>
          </ol>
        </section>
      </div>
    </>
  );
}
