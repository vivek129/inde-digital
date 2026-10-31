import type { Metadata } from 'next';
import Link from 'next/link';
import { caseStudies } from '../../../content';
import { Arrow } from '../../../ui';
import { IdentityShowcase } from '../../../components/site/ServiceVisual';

export const metadata: Metadata = { title: { absolute: 'Work | INDE DIGITAL' } };

export default function WorkPage() {
  const study = caseStudies.find(item => item.published) ?? caseStudies[0];
  return <>
    <header className="intro"><p className="eyebrow">Inside the studio</p><h1>Thinking made visible.</h1><p className="lede">A closer look at how an idea becomes a brand system. Starting with our own.</p></header>
    <section className="band studio-project" aria-label="INDE studio project">
      <Link className="study" href={`/work/${study.slug}/`}><div className="study-visual"><IdentityShowcase /></div><div className="study-copy"><p className="kicker">INDE DIGITAL / Studio project</p><h2>{study.title}</h2><p>Positioning, a distinctive identity and a responsive website. Explore the thinking and the details behind the INDE system.</p><span className="text-link">Explore the project <Arrow diagonal /></span></div></Link>
      <div className="studio-project-details"><div><p className="eyebrow">What we made</p><ul className="chips"><li>Brand identity</li><li>Website</li><li>Asset library</li></ul></div><div><p>This is our own studio project, currently in development. It brings together the same strategy, creative and digital thinking we apply to a brief.</p><Link className="text-link" href="/contact/">Have a project in mind? <Arrow /></Link></div></div>
    </section>
  </>;
}
