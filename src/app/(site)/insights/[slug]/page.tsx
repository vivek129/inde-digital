import type { Metadata } from 'next';
import { NoteArt } from '../../../../components/site/StudioArt';
import { notFound } from 'next/navigation';
import { insights } from '../../../../content';
import { Action, Intro } from '../../../../components/site/Editorial';

type Params = { slug: string };

export function generateStaticParams() {
  return insights.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const note = insights.find((item) => item.slug === slug);
  return { title: { absolute: note ? note.title + ' | INDE Digital' : 'Insights | INDE Digital' }, description: note?.summary };
}

export default async function InsightPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const note = insights.find((item) => item.slug === slug);
  if (!note) notFound();
  const service = slug === 'automate-friction' ? 'business-automation' : slug === 'identity-that-moves' ? 'brand-strategy' : 'performance-growth';

  return (
    <article>
      <Intro label={note.category} title={note.title} back={{ href: '/insights/', label: 'All insights' }}>{note.summary}</Intro>
      <div className="ed-wrap ed-article-layout">
        <nav className="ed-toc" aria-label="In this article">
          <p className="ed-label">In this article</p>
          {note.body.map((section, index) => <a href={`#section-${index + 1}`} key={section.heading}>{section.heading}</a>)}
        </nav>
        <div className="ed-prose ed-article-copy">
          <NoteArt slug={note.slug} />
          {note.body.map((section, index) => <section id={`section-${index + 1}`} key={section.heading}><h2>{section.heading}</h2><p>{section.copy}</p></section>)}
          <div className="ed-article-next"><Action href={`/services/#${service}`} quiet>See the related service</Action><Action href="/insights/" quiet>Back to insights</Action></div>
        </div>
      </div>
    </article>
  );
}
