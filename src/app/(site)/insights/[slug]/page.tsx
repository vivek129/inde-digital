import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { insights } from '../../../../content';
import { Arrow } from '../../../../ui';
import { InsightArtwork } from '../../../../components/site/InsightCards';

type Params = { slug: string };

export function generateStaticParams() {
  return insights.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const note = insights.find((item) => item.slug === slug);
  return { title: { absolute: note ? `${note.title} | INDE DIGITAL` : 'Insights | INDE DIGITAL' } };
}

export default async function InsightPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const note = insights.find((item) => item.slug === slug);
  if (!note) notFound();

  return (
    <>
      <header className="intro">
        <p className="eyebrow">{note.category}</p>
        <h1>{note.title}</h1>
        <p className="lede">{note.summary}</p>
      </header>
      <article className="band article note-article">
        <div className="insight-cover insight-article-cover"><InsightArtwork slug={note.slug} sizes="(max-width: 760px) 100vw, 760px" /></div>
        <div className="note-sections">
          {note.body.map((section, index) => (
            <section key={section.heading} className="note-section-row">
              <div className="note-section-head">
                <span className="note-section-index" aria-hidden="true">0{index + 1}</span>
                <h2>{section.heading}</h2>
              </div>
              <p>{section.copy}</p>
            </section>
          ))}
        </div>
        <p className="article-footer-link">
          <Link className="text-link" href="/insights/">
            All notes <Arrow />
          </Link>
        </p>
      </article>
    </>
  );
}
