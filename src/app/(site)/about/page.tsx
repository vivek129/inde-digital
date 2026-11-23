import type { Metadata } from 'next';
import {
  PageIntro,
  ProcessSteps,
  SectionHeading,
} from '../../../components/site/StudioParts';
import { GrowthHero } from '../../../components/site/GrowthHero';

export const metadata: Metadata = {
  title: { absolute: 'The Studio | INDE DIGITAL' },
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        label="The thinking behind INDE"
        title={
          <>
            Independent minds.
            <br />
            <span className="nd-accent">Connected by the work.</span>
          </>
        }
        copy="We bring brand strategy, creative production, performance marketing and purposeful automation around one brief."
      />
      <section className="nd-about-intro nd-wrap">
        <GrowthHero />
        <div className="nd-about-copy" data-reveal>
          <p className="nd-eyebrow">Why INDE exists</p>
          <h2>
            Good ideas need
            <br />
            good follow-through.
          </h2>
          <p>
            A brand can look right and still say very little. A campaign can get
            attention and still leave people wondering what to do next.
          </p>
          <p>
            INDE connects the pieces: a clear position, work that earns
            attention, a considered digital experience and systems that keep the
            conversation moving.
          </p>
          <p>
            We start with the business challenge. Then bring the disciplines it
            actually needs.
          </p>
        </div>
      </section>
      <section className="nd-section nd-wrap">
        <SectionHeading
          label="Our way of working"
          title={
            <>
              Clear thinking.
              <br />
              Then considered action.
            </>
          }
          copy="A practical process that gives the work direction—and leaves room to learn."
        />
        <ProcessSteps />
      </section>
      <section className="nd-principles">
        <div className="nd-wrap nd-section">
          <SectionHeading
            label="What guides the work"
            title="Useful beats complicated."
          />
          <div className="nd-principle-grid">
            <article>
              <span>Clarity</span>
              <h3>Know what we’re solving.</h3>
              <p>
                Agree on the audience, the business goal and the next useful
                action before deciding what to make.
              </p>
            </article>
            <article>
              <span>Connection</span>
              <h3>Make the hand-offs work.</h3>
              <p>
                Keep the promise consistent from the first impression to the
                website, the enquiry and the follow-up.
              </p>
            </article>
            <article>
              <span>Judgment</span>
              <h3>Put people in the right places.</h3>
              <p>
                Use tools and AI to support the work. Keep context, creative
                decisions and meaningful review in human hands.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
