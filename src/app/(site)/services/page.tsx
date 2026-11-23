import type { Metadata } from 'next';
import Link from 'next/link';
import { services } from '../../../content';
import { Arrow } from '../../../ui';
import {
  PageIntro,
  ServiceArtwork,
} from '../../../components/site/StudioParts';
import { serviceStories } from '../../../components/site/studio-content';
import { JourneyDemo } from '../../../components/site/JourneyDemo';

export const metadata: Metadata = {
  title: { absolute: 'Services | INDE DIGITAL' },
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        label="Our expertise"
        title={
          <>
            The right expertise.
            <br />
            <span className="nd-accent">Around your ambition.</span>
          </>
        }
        copy="A sharper brand. Better creative. More qualified enquiries. Less friction. Start with what your business needs to change."
      />
      <div className="nd-services-layout nd-wrap">
        <nav className="nd-service-nav" aria-label="Jump to a service">
          <span>EXPLORE THE SERVICES</span>
          {services.map((service) => (
            <a href={`#${service.id}`} key={service.key}>
              {service.title}
              <Arrow diagonal />
            </a>
          ))}
          <Link href="/contact/" className="nd-service-nav-help">
            Not sure where to start? <Arrow />
          </Link>
        </nav>
        <div className="nd-service-details">
          {services.map((service) => (
            <section
              id={service.id}
              className="nd-service-detail"
              key={service.key}
              aria-labelledby={`heading-${service.key}`}
            >
              <div className="nd-detail-top">
                <p className="nd-eyebrow">{service.title}</p>
                <h2 id={`heading-${service.key}`}>
                  {serviceStories[service.key].headline}
                </h2>
                <p>{service.description}</p>
              </div>
              <ServiceArtwork
                kind={service.key}
                sizes="(max-width: 900px) 100vw, 65vw"
              />
              <div className="nd-detail-included">
                <div>
                  <h3>How we can help</h3>
                  <ul>
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>What you leave with</h3>
                  <p>{service.deliverable}</p>
                  <p className="nd-detail-outcome">
                    {serviceStories[service.key].outcome}
                  </p>
                  <Link
                    className="nd-button"
                    href={`/contact/?service=${service.key}`}
                  >
                    {serviceStories[service.key].linkLabel}
                    <Arrow diagonal />
                  </Link>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
      <section className="nd-connection">
        <div className="nd-section nd-wrap">
          <p className="nd-eyebrow">Better together</p>
          <h2 className="nd-connection-heading">
            Different disciplines.
            <br />
            The same direction.
          </h2>
          <JourneyDemo />
        </div>
      </section>
    </>
  );
}
