import Link from 'next/link';
import type { Insight } from '../../content';
import { BrandImage } from './BrandImage';
import { Mark } from '../../ui';

export function InsightArtwork({ slug, sizes = '(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw' }: { slug: string; sizes?: string }) {
  if (slug === 'attention-is-a-start') return <BrandImage image="growth" sizes={sizes} />;
  if (slug === 'automate-friction') return <BrandImage image="automation" sizes={sizes} />;
  return <div className="insight-identity" role="img" aria-label="The original orange INDE symbol with Ideas Into Impact typography on navy">
    <div className="insight-identity-header"><span>INDE DIGITAL</span><span>Brand notes</span></div>
    <div className="insight-identity-body"><p>Ideas into<br /><strong>Impact.</strong></p><Mark /></div>
    <div className="insight-identity-footer"><span>A clear point of view.</span><div aria-hidden="true"><i /><i /><i /></div></div>
  </div>;
}

function readingMinutes(note: Insight) {
  const words = [note.title, note.summary, ...note.body.flatMap(section => [section.heading, section.copy])].join(' ').trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function InsightCards({ notes, headingLevel = 'h3' }: { notes: Insight[]; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  return <div className="insight-grid">{notes.map(note => <Link className="insight-card" href={`/insights/${note.slug}/`} key={note.slug} aria-labelledby={`note-${note.slug}`}>
    <div className="insight-cover"><InsightArtwork slug={note.slug} /></div>
    <div className="insight-card-copy"><div className="insight-meta"><span>{note.category.split('/').at(-1)?.trim()}</span><span>{readingMinutes(note)} min read</span></div><Heading className="insight-title" id={`note-${note.slug}`}>{note.title}</Heading><p>{note.summary}</p><div className="insight-card-footer"><span>Read the note</span><span aria-hidden="true">↗</span></div></div>
  </Link>)}</div>;
}
