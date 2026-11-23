import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow } from '../../../ui';
import { BrandBoard, PageIntro } from '../../../components/site/StudioParts';

export const metadata: Metadata = {
  title: { absolute: 'Studio Work | INDE DIGITAL' },
};
export default function WorkPage() {
  return (
    <>
      <PageIntro
        label="Studio work"
        title={
          <>
            A point of view.
            <br />
            <span className="nd-accent">Put into practice.</span>
          </>
        }
        copy="Explore the INDE identity project: the strategy, visual system and digital experience we are building for our own studio."
      />
      <section className="nd-work-index nd-wrap">
        <Link className="nd-featured-work" href="/work/inde-in-motion/">
          <BrandBoard />
          <div className="nd-work-caption">
            <div>
              <p className="nd-eyebrow">
                INDE DIGITAL / STUDIO PROJECT IN DEVELOPMENT
              </p>
              <h2>One mark. A world of possibilities.</h2>
            </div>
            <span className="nd-round-arrow" aria-hidden="true">
              ↗
            </span>
          </div>
        </Link>
        <div className="nd-work-summary">
          <p>Brand identity · Digital experience · Asset system</p>
          <p>
            Our own brand is the starting point. This study shows the work
            developed so far, and the thinking behind it.
          </p>
          <Link href="/work/inde-in-motion/" className="nd-text-link">
            Read the studio project <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}
