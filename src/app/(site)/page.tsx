import { pageMetadata, organization, siteUrl } from '../../seo';
import { StructuredData } from '../../components/site/StructuredData';
import Link from 'next/link';
import { Action, NotesIndex, ServiceIndex, WorkFeature } from '../../components/site/Editorial';
import { studioFaqs } from '../../components/site/studio-content';
import { BannerScene } from '../../components/site/BannerScene';
import Loop from '../../sections/Loop';
import { studioCallHref } from '../../contact-links';

export const metadata = pageMetadata(
  '/',
  'INDE Digital | Brand, Marketing, Custom Software & AI',
  'INDE Digital builds brands, runs campaigns and develops custom software, AI agents and automated workflows for business teams.',
);

export default function HomePage() {
  return (
    <>
      <StructuredData data={{
        '@graph': [
          organization,
          {
            '@type': 'WebSite',
            name: 'INDE Digital',
            ...(siteUrl && { url: siteUrl }),
            publisher: { '@type': 'Organization', name: organization.name, '@id': organization['@id'] },
          },
        ],
      }} />
      <section className="journey" aria-labelledby="home-title">
        <BannerScene />
        <div className="journey-copy">
          <h1 id="home-title"><span>Give your brand</span> <span>room to <em>grow.</em></span></h1>
          <p>INDE Digital brings brand strategy and marketing together<br className="wide-break" /> with custom software, AI agents and automation.</p>
          <div className="ed-actions">
            <a href="#services" className="ed-button">Explore services <span aria-hidden="true">↓</span></a>
            <Link href="/work/" className="ed-button secondary">Our work <span aria-hidden="true">↗</span></Link>
            <a href={studioCallHref} className="ed-button secondary banner-call">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true">
                <path d="m8 3 3 5-2 2c1.2 2.5 2.5 3.8 5 5l2-2 5 3-1 4c-8 1-17-8-16-16l4-1Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
              Call us
            </a>
          </div>
        </div>
      </section>
      <section id="services" className="ed-wrap ed-section centered">
        <h2>What we do</h2>
        <ServiceIndex />
        <Action href="/services/" quiet>Compare all services</Action>
      </section>
      <section className="ed-wrap" aria-label="Featured work"><WorkFeature /></section>
      <section className="ed-wrap ed-section centered">
        <h2>Notes from the studio</h2>
        <NotesIndex compact />
        <Action href="/insights/" quiet>All insights</Action>
      </section>
      <section className="questions">
        <h2>Before we start</h2>
        {studioFaqs.map(({ question, answer }) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </section>
      <Loop />
    </>
  );
}
