import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { insights } from '../../../../content';
import { Arrow } from '../../../../ui';
import { InsightArtwork } from '../../../../components/site/InsightCards';
import { PageIntro } from '../../../../components/site/StudioParts';
type Params = { slug: string };
export function generateStaticParams() {
  return insights.map((note) => ({ slug: note.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = insights.find((item) => item.slug === slug);
  return {
    title: {
      absolute: note
        ? `${note.title} | INDE DIGITAL`
        : 'Insights | INDE DIGITAL',
    },
  };
}
export default async function InsightPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const note = insights.find((item) => item.slug === slug);
  if (!note) notFound();
  return (
    <>
      <PageIntro
        label={note.category}
        title={note.title}
        copy={note.summary}
        breadcrumb={{ href: '/insights/', label: 'All insights' }}
      />
      <article className="nd-article nd-wrap">
        <div className="nd-article-cover">
          <InsightArtwork
            eager
            slug={note.slug}
            sizes="(max-width: 900px) 100vw, 900px"
          />
        </div>
        <div className="nd-article-layout">
          <nav aria-label="In this article">
            <span>IN THIS NOTE</span>
            {note.body.map((section, index) => (
              <a href={`#section-${index + 1}`} key={section.heading}>
                {section.heading}
              </a>
            ))}
          </nav>
          <div className="nd-article-body">
            {note.body.map((section, index) => (
              <section id={`section-${index + 1}`} key={section.heading}>
                <h2>{section.heading}</h2>
                <p>{section.copy}</p>
              </section>
            ))}
            <Link className="nd-text-link" href="/insights/">
              Back to all insights <Arrow />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
