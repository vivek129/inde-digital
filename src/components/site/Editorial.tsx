import Link from 'next/link';
import type { ReactNode } from 'react';
import { insights, services } from '../../content';
import { NoteArt } from './StudioArt';
import { Arrow, Mark } from '../../ui';

export function Action({ href, children, quiet = false }: { href: string; children: ReactNode; quiet?: boolean }) {
  return <Link href={href} className={quiet ? 'ed-link' : 'ed-button'}>{children}<Arrow diagonal={!quiet} /></Link>;
}

export function Intro({ label, title, children, back }: { label?: string; title: string; children: ReactNode; back?: { href: string; label: string } }) {
  return (
    <header className="ed-intro ed-wrap">
      {back && <Link href={back.href} className="ed-back">← {back.label}</Link>}
      {label && <p className="ed-label">{label}</p>}
      <h1>{title}</h1>
      <p className="ed-lede">{children}</p>
    </header>
  );
}

export function ServiceIndex() {
  return (
    <ul className="ed-service-index">
      {services.map((service) => (
        <li key={service.key}>
          <Link href={`/services/#${service.id}`}>
            <img src={`/studio/${service.key === 'automation' ? 'ai-task' : service.key}.webp`} width="150" height="150" loading="lazy" alt="" />
            <h3>{service.title}</h3>
            <p>{service.statement}</p>
            <Arrow diagonal />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function IdentitySpread({ caption = true, priority = false }: { caption?: boolean; priority?: boolean }) {
  return (
    <figure className="ed-identity">
      <div className="ed-spread">
        <div className="ed-spread-poster" aria-hidden="true">
          <span>INDE DIGITAL</span>
          <Mark />
          <strong>Ideas into<br />Impact.</strong>
        </div>
        <div className="ed-spread-assets">
          <img src="/brand-assets/social-story.png" alt="INDE Digital social story with the headline Make it move" width={1080} height={1920} loading={priority ? 'eager' : 'lazy'} />
          <img src="/brand-assets/business-card-front.png" alt="INDE Digital business card with orange mark on navy" width={1050} height={600} loading={priority ? 'eager' : 'lazy'} />
        </div>
      </div>
      {caption && <figcaption>INDE Digital poster, social story and business card</figcaption>}
    </figure>
  );
}

export function WorkFeature() {
  return (
    <article className="ed-work-feature">
      <IdentitySpread />
      <div>
        <p className="ed-label">Studio project</p>
        <h3>The INDE identity</h3>
        <p>Our first design challenge was a signature. How small could we make it before it lost its character?</p>
        <Action href="/work/inde-in-motion/" quiet>Read the case study</Action>
      </div>
    </article>
  );
}

export function NotesIndex({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={compact ? 'ed-notes ed-notes-compact' : 'ed-notes'}>
      {insights.map((note) => (
        <li key={note.slug}>
          <Link href={`/insights/${note.slug}/`}>
            <NoteArt slug={note.slug} />
            <span className="ed-label">{note.category}</span>
            <div><h3>{note.title}</h3><p>{note.summary}</p></div>
            <Arrow diagonal />
          </Link>
        </li>
      ))}
    </ul>
  );
}
