import type { Metadata } from 'next';
import { pageMetadata, organization, siteUrl } from '../../../../seo';
import { StructuredData } from '../../../../components/site/StructuredData';
import { notFound } from 'next/navigation';
import { caseStudies } from '../../../../content';
import { Action, IdentitySpread, Intro } from '../../../../components/site/Editorial';

type Params = { slug: string };

export function generateStaticParams() {
  return caseStudies.filter((study) => study.published).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find(item => item.slug === slug && item.published);
  if (!study) notFound();
  return pageMetadata(
    `/work/${slug}/`,
    'The INDE Identity Case Study | INDE Digital',
    'See how INDE Digital turned a handwritten mark into a logo family, a responsive website and templates for social media and print.',
    'article',
  );
}

export default async function WorkStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug && item.published);
  if (!study) notFound();

  return (
    <>
      <StructuredData data={{
        '@type': 'Article',
        headline: 'The INDE identity',
        description: study.challenge,
        author: organization,
        ...(siteUrl && { url: `${siteUrl}/work/${slug}/` }),
      }} />
      <Intro label="Studio case study" title="The INDE identity" back={{ href: '/work/', label: 'All work' }}>
        We built a visual system around our handwritten mark so it could work across a proposal, a social post and a small screen.
      </Intro>
      <div className="ed-wrap ed-case">
        <IdentitySpread priority />
        <dl className="ed-facts">
          <div><dt>Project</dt><dd>{study.client} studio identity</dd></div>
          <div><dt>Scope</dt><dd>Logo system, brand assets, website</dd></div>
          <div><dt>Project type</dt><dd>Internal studio project</dd></div>
        </dl>
        <section className="ed-section ed-split">
          <h2>What we built</h2>
          <div className="ed-prose">
            <p>We kept the tilted dot and connected strokes of the original mark. We created vector versions for print and screens, then set rules for spacing, scale and contrast.</p>
            <ul>{study.built.map((item) => <li key={item}>{item}</li>)}</ul>
            <p>For the original templates, we paired Manrope with navy and orange. Open the kit to see how the same mark changes on light and dark backgrounds.</p>
            <Action href="/brand/" quiet>Open the brand kit</Action>
          </div>
        </section>
        <section className="ed-case-gallery ed-section" aria-labelledby="application-title">
          <h2 id="application-title">In use</h2>
          <div>
            <figure><img src="/brand-assets/linkedin-banner.png" alt="INDE LinkedIn banner with the orange mark and Ideas into Impact headline" width={1584} height={396} loading="lazy" /><figcaption>LinkedIn banner</figcaption></figure>
            <figure><img src="/brand-assets/business-card-back.png" alt="INDE business card template with navy type and orange mark" width={1050} height={600} loading="lazy" /><figcaption>Business card template</figcaption></figure>
          </div>
        </section>
      </div>
    </>
  );
}
