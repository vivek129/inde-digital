import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { caseStudies } from '../../../../content';
import { Arrow } from '../../../../ui';
import { SpecimenScene } from '../../../../components/site/scenes';
import { BrandImage } from '../../../../components/site/BrandImage';

type Params = { slug: string };

export function generateStaticParams() {
  return caseStudies.filter((study) => study.published).map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  return { title: { absolute: study ? `${study.title} | INDE DIGITAL` : 'Work | INDE DIGITAL' } };
}

const fields = [
  ['The challenge', 'challenge'],
  ['The insight', 'insight'],
  ['The idea', 'idea'],
  ['The execution', 'execution'],
  ['The result', 'results'],
  ['The impact', 'impact'],
] as const;

export default async function WorkStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug && item.published);
  if (!study) notFound();

  return (
    <>
      <header className="intro">
        <p className="eyebrow">{study.client} / {study.kind === 'studio' ? 'Studio project' : 'Client project'}</p>
        <h1>{study.title}</h1>
        <p className="lede">{study.idea}</p>
      </header>
      <section className="band">
        <div className="split">
          <div className="creative-slot">
            <BrandImage image="hero" />
          </div>
          <div className="creative-slot">
            <SpecimenScene />
          </div>
        </div>
      </section>
      <article className="band article study-article">
        <div className="study-dossier">
          {fields.map(([label, key], index) => (
            <section key={key} className="dossier-card">
              <span className="dossier-index" aria-hidden="true">0{index + 1}</span>
              <h2>{label}</h2>
              <p>{study[key]}</p>
            </section>
          ))}
        </div>
        <section className="study-deliverables">
          <h2>What we built</h2>
          <ul className="chips">
            {study.built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <p className="article-footer-link">
          <Link className="text-link" href="/brand/">
            Explore the brand system <Arrow />
          </Link>
        </p>
      </article>
    </>
  );
}
