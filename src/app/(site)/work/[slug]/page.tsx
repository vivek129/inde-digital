import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { caseStudies } from '../../../../content';
import { Arrow } from '../../../../ui';
import { BrandBoard, PageIntro } from '../../../../components/site/StudioParts';

type Params = { slug: string };
export function generateStaticParams() {
  return caseStudies
    .filter((study) => study.published)
    .map((study) => ({ slug: study.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  return {
    title: {
      absolute: study
        ? `${study.title} | INDE DIGITAL`
        : 'Studio work | INDE DIGITAL',
    },
  };
}
export default async function WorkStudyPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const study = caseStudies.find(
    (item) => item.slug === slug && item.published,
  );
  if (!study) notFound();
  return (
    <>
      <PageIntro
        label="INDE DIGITAL / Studio identity"
        title={
          <>
            One mark.
            <br />
            <span className="nd-accent">A world of possibilities.</span>
          </>
        }
        copy="Turning a flowing handwritten symbol into a clear, consistent identity for a connected digital studio."
        breadcrumb={{ href: '/work/', label: 'All studio work' }}
      />
      <div className="nd-case-cover nd-wrap">
        <BrandBoard />
      </div>
      <div className="nd-case-facts nd-wrap">
        <div>
          <span>PROJECT</span>
          <p>INDE’s own studio identity</p>
        </div>
        <div>
          <span>DISCIPLINES</span>
          <p>Strategy, brand & digital design</p>
        </div>
        <div>
          <span>STATUS</span>
          <p>In development</p>
        </div>
      </div>
      <article className="nd-case-story nd-wrap">
        <section>
          <p className="nd-eyebrow">The challenge</p>
          <h2>
            Keep the character.
            <br />
            Build the system.
          </h2>
          <p>
            {study.challenge} The identity needed to work just as clearly in a
            proposal, a campaign and a small mobile screen.
          </p>
        </section>
        <section>
          <p className="nd-eyebrow">The idea</p>
          <h2>An idea with somewhere to go.</h2>
          <p>
            {study.insight} FLOW connects that character to a practical system:
            clear typography, purposeful colour, usable layouts and motion that
            directs attention.
          </p>
        </section>
        <section>
          <p className="nd-eyebrow">The work</p>
          <h2>More than a logo.</h2>
          <ul>
            {study.built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link className="nd-text-link" href="/brand/">
            Open the brand system <Arrow diagonal />
          </Link>
        </section>
        <section>
          <p className="nd-eyebrow">Where it stands</p>
          <h2>A foundation to build on.</h2>
          <p>
            {study.results} Commercial performance has not been measured; this
            is a record of the identity and digital work so far.
          </p>
        </section>
      </article>
    </>
  );
}
