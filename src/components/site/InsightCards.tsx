import Link from 'next/link';
import type { Insight } from '../../content';
import { Arrow } from '../../ui';
import { ServiceArtwork } from './StudioParts';

export function InsightArtwork({
  slug,
  sizes,
  eager = false,
}: {
  slug: string;
  sizes?: string;
  eager?: boolean;
}) {
  const kind =
    slug === 'attention-is-a-start'
      ? 'growth'
      : slug === 'automate-friction'
        ? 'automation'
        : 'strategy';
  return (
    <ServiceArtwork
      kind={kind}
      sizes={sizes ?? '(max-width: 700px) 100vw, 33vw'}
      eager={eager}
    />
  );
}
function readingMinutes(note: Insight) {
  return Math.max(
    1,
    Math.ceil(
      [note.title, note.summary, ...note.body.map((section) => section.copy)]
        .join(' ')
        .split(/\s+/).length / 200,
    ),
  );
}
export function InsightCards({
  notes,
  headingLevel = 'h3',
}: {
  notes: Insight[];
  headingLevel?: 'h2' | 'h3';
}) {
  const Heading = headingLevel;
  return (
    <div className="nd-insight-grid">
      {notes.map((note) => (
        <article className="nd-insight-card" key={note.slug} data-reveal>
          <Link
            href={`/insights/${note.slug}/`}
            aria-labelledby={`note-${note.slug}`}
          >
            <div className="nd-insight-art">
              <InsightArtwork slug={note.slug} />
              <span>{note.category.split('/').at(-1)?.trim()}</span>
            </div>
            <div className="nd-insight-copy">
              <p className="nd-insight-meta">
                From the studio <span>{readingMinutes(note)} min read</span>
              </p>
              <Heading id={`note-${note.slug}`}>{note.title}</Heading>
              <p>{note.summary}</p>
              <span className="nd-insight-read">
                Read the insight <Arrow diagonal />
              </span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
