import Image from 'next/image';
import Link from 'next/link';
import { coreServices as services, process, type ServiceKey } from '../../content';
import { Arrow, Mark } from '../../ui';
import { serviceStories } from './studio-content';

export function ServiceArtwork({
  kind,
  sizes = '(max-width: 700px) 100vw, 50vw',
  eager = false,
}: {
  kind: ServiceKey;
  sizes?: string;
  eager?: boolean;
}) {
  return (
    <div className={`nd-art nd-art-${kind}`}>
      <Image
        src={`/media/inde-${kind}-3d.webp`}
        alt={serviceStories[kind].alt}
        fill
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
      />
    </div>
  );
}

export function PageIntro({
  label,
  title,
  copy,
  breadcrumb,
}: {
  label: string;
  title: React.ReactNode;
  copy: string;
  breadcrumb?: { href: string; label: string };
}) {
  return (
    <header className="nd-page-intro nd-wrap">
      {breadcrumb && (
        <Link className="nd-back" href={breadcrumb.href}>
          ← {breadcrumb.label}
        </Link>
      )}
      <p className="nd-eyebrow">{label}</p>
      <h1 data-page-title>{title}</h1>
      <p className="nd-intro-copy">{copy}</p>
    </header>
  );
}

export function SectionHeading({
  label,
  title,
  copy,
  link,
}: {
  label: string;
  title: React.ReactNode;
  copy?: string;
  link?: { href: string; label: string };
}) {
  return (
    <div className="nd-section-head" data-reveal>
      <div>
        <p className="nd-eyebrow">{label}</p>
        <h2>{title}</h2>
      </div>
      {copy && <p>{copy}</p>}
      {link && (
        <Link className="nd-text-link" href={link.href}>
          {link.label}
          <Arrow />
        </Link>
      )}
    </div>
  );
}

export function ServiceCards() {
  return (
    <div className="nd-service-grid">
      {services.map((service) => (
        <article className="nd-service-card" key={service.key} data-reveal>
          <div className="nd-service-art">
            <ServiceArtwork kind={service.key} />
            <span className="nd-service-type">{service.title}</span>
          </div>
          <div className="nd-service-body">
            <p className="nd-service-need">
              {serviceStories[service.key].need}
            </p>
            <h3>{serviceStories[service.key].headline}</h3>
            <p>{serviceStories[service.key].summary}</p>
            <div className="nd-service-bottom">
              <Link className="nd-text-link" href={`/services/#${service.id}`}>
                Explore service <Arrow diagonal />
              </Link>
              <span>{service.items.slice(0, 2).join(' / ')}</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ProcessSteps() {
  return (
    <ol className="nd-process">
      {process.map((step, index) => (
        <li key={step.title} data-reveal>
          <span className="nd-process-number">0{index + 1}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function BrandBoard() {
  return (
    <div
      className="nd-brand-board"
      role="img"
      aria-label="INDE identity system with the original orange symbol, navy wordmark, Manrope typography and orange, navy and white colour palette"
    >
      <div className="nd-brand-main">
        <span>INDE / THE IDENTITY SYSTEM</span>
        <Mark />
        <p>
          Ideas into
          <br />
          <strong>Impact.</strong>
        </p>
      </div>
      <div className="nd-brand-details">
        <div className="nd-brand-wordmark">
          <Mark />
          <span>
            <b>INDE</b> DIGITAL
          </span>
        </div>
        <div className="nd-brand-type">
          <span>MANROPE / ONE VOICE, MANY EXPRESSIONS</span>
          <strong>Aa</strong>
          <p>Clear. Connected. Human.</p>
        </div>
        <div className="nd-brand-colours">
          <i />
          <i />
          <i />
          <span>AN IDENTITY MADE TO MOVE.</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectNudge({
  title = 'What would you like to change?',
  copy = 'A brand to build, a campaign to launch or a process to simplify. Tell us where you want to go.',
}: {
  title?: string;
  copy?: string;
}) {
  return (
    <section className="nd-nudge nd-wrap">
      <div data-reveal>
        <p className="nd-eyebrow">Your next chapter</p>
        <h2>{title}</h2>
        <p>{copy}</p>
      </div>
      <Link className="nd-button nd-button-orange" href="/contact/">
        Start a project <Arrow diagonal />
      </Link>
    </section>
  );
}
