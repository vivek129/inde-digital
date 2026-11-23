import type { Metadata } from 'next';
import Link from 'next/link';
import { insights, services } from '../../content';
import { Arrow } from '../../ui';
import { GrowthHero } from '../../components/site/GrowthHero';
import { JourneyDemo } from '../../components/site/JourneyDemo';
import {
  BrandBoard,
  SectionHeading,
  ServiceCards,
} from '../../components/site/StudioParts';
import { InsightCards } from '../../components/site/InsightCards';
import { studioFaqs } from '../../components/site/studio-content';

export const metadata: Metadata = {
  title: { absolute: 'INDE DIGITAL | Brand, Creative, Growth & Automation' },
};

export default function HomePage() {
  return (
    <>
      <section className="nd-hero nd-wrap" aria-labelledby="hero-title">
        <div className="nd-hero-copy">
          <p className="nd-eyebrow">
            <i className="nd-dot" /> Independent thinking. Connected growth.
          </p>
          <h1 id="hero-title">
            <span data-hero-line>Make your brand</span>
            <br />
            <span className="nd-accent" data-hero-line>
              mean business.
            </span>
          </h1>
          <p data-hero-copy>
            Build a brand people choose. Create work they notice. Turn attention
            into enquiries—and keep the follow-up moving.
          </p>
          <div className="nd-hero-actions" data-hero-copy>
            <a className="nd-button" href="#services">
              Find your starting point <Arrow diagonal />
            </a>
            <Link className="nd-text-link" href="/contact/">
              Start a project <Arrow />
            </Link>
          </div>
          <p className="nd-hero-note" data-hero-copy>
            Strategy, creative, performance and AI.
            <br />
            One connected plan for your business.
          </p>
        </div>
        <GrowthHero />
      </section>
      <div className="nd-practice-strip nd-wrap" aria-label="Our disciplines">
        <span>Ideas into Impact.</span>
        <div>
          {services.map((service) => (
            <Link href={`/services/#${service.id}`} key={service.key}>
              {service.title}
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </div>

      <section
        className="nd-section nd-wrap"
        id="services"
        aria-labelledby="services-title"
      >
        <SectionHeading
          label="What we can help you change"
          title={
            <span id="services-title">
              Four disciplines.
              <br />A more connected business.
            </span>
          }
          copy="Choose the challenge that feels familiar. Start with one service, or bring the right mix together."
        />
        <ServiceCards />
      </section>

      <section className="nd-connection" aria-labelledby="connection-title">
        <div className="nd-wrap nd-section">
          <SectionHeading
            label="The advantage of connected thinking"
            title={
              <span id="connection-title">
                Good marketing shouldn’t
                <br />
                end at the click.
              </span>
            }
            copy="Your brand, campaigns, website and follow-up should work as one experience. Here’s what that can look like."
          />
          <JourneyDemo />
        </div>
      </section>

      <section className="nd-section nd-wrap" aria-labelledby="work-title">
        <SectionHeading
          label="A look inside the work"
          title={<span id="work-title">The idea, made real.</span>}
          link={{ href: '/work/', label: 'Explore our studio work' }}
        />
        <Link
          className="nd-featured-work"
          href="/work/inde-in-motion/"
          aria-label="Explore the INDE identity studio project"
        >
          <BrandBoard />
          <div className="nd-work-caption">
            <div>
              <p className="nd-eyebrow">
                INDE DIGITAL / OUR OWN STUDIO PROJECT
              </p>
              <h3>One mark. A world of possibilities.</h3>
            </div>
            <div>
              <p>Brand identity · Website · Asset library</p>
              <span className="nd-round-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
          </div>
        </Link>
      </section>

      <section className="nd-notes-section">
        <div className="nd-section nd-wrap">
          <SectionHeading
            label="Ideas worth passing on"
            title="A little perspective."
            link={{ href: '/insights/', label: 'All insights' }}
          />
          <InsightCards notes={insights} />
        </div>
      </section>

      <section
        className="nd-faq-section nd-section nd-wrap"
        aria-labelledby="faq-title"
      >
        <div>
          <p className="nd-eyebrow">Before we begin</p>
          <h2 id="faq-title">
            Good questions.
            <br />
            Straight answers.
          </h2>
          <Link href="/about/" className="nd-text-link">
            Meet the thinking behind INDE <Arrow />
          </Link>
        </div>
        <div className="nd-faqs">
          {studioFaqs.map((faq) => (
            <details key={faq.question}>
              <summary>
                {faq.question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
