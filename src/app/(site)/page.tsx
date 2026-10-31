import type { Metadata } from 'next';
import Link from 'next/link';
import { process, insights, caseStudies } from '../../content';
import { Arrow, Mark } from '../../ui';
import { FlowStage } from '../../components/site/FlowStage';
import { IdentityShowcase } from '../../components/site/ServiceVisual';
import { ServiceSpotlight } from '../../components/site/ServiceSpotlight';
import { InsightCards } from '../../components/site/InsightCards';

export const metadata: Metadata = { title: { absolute: 'INDE DIGITAL | Ideas Into Impact — Digital Growth, Creative & AI' } };

export default function HomePage() {
  const study = caseStudies[0];
  return <>
    <section className="hero-block" aria-labelledby="hero-title">
      <div className="hero-heading">
        <div className="hero-meta-bar">
          <p className="eyebrow"><span className="status-dot" /> Brand. Creative. Growth. Connected.</p>
          <p className="hero-disciplines" aria-hidden="true">Strategy · Creative · Performance · AI</p>
        </div>
        <h1 id="hero-title"><span className="hero-line-mask"><span data-hero-line>Ideas into</span></span><span className="hero-line-mask accent"><span data-hero-line>Impact.</span></span></h1>
        <div className="hero-intro" data-hero-copy>
          <p className="lede">We connect brand strategy, creative campaigns and digital systems to help your business move forward.</p>
          <div className="actions"><Link className="button primary" href="/contact/">Start a project <Arrow diagonal /></Link><a className="text-link" href="#services">Find your next move <span aria-hidden="true">↓</span></a></div>
        </div>
      </div>
      <FlowStage />
    </section>

    <section id="services" className="band practice-section" aria-labelledby="services-title">
      <div className="band-head"><div><p className="eyebrow">The expertise</p><h2 id="services-title">What’s your<br />next move?</h2></div><p>A brand to define. Content to create. Growth to unlock. Choose where you want to begin.</p></div>
      <ServiceSpotlight />
    </section>

    <section className="band featured-work" aria-labelledby="work-title">
      <div className="band-head"><div><p className="eyebrow">Inside the studio</p><h2 id="work-title">Our thinking.<br />Out in the world.</h2></div><Link className="text-link" href="/work/">Explore the work <Arrow /></Link></div>
      <Link className="study" href={`/work/${study.slug}/`} data-reveal><div className="study-visual"><IdentityShowcase /></div><div className="study-copy"><p className="kicker">INDE DIGITAL / Studio project</p><h3>{study.title}</h3><p>Our own identity, from a distinctive mark to a connected digital presence. A closer look at the system behind INDE.</p><span className="text-link">Inside the brand <Arrow diagonal /></span></div></Link>
    </section>

    <section className="band process-band" aria-labelledby="process-title"><div className="band-head"><div><p className="eyebrow">The way we work</p><h2 id="process-title">From a good question<br />to a useful outcome.</h2></div><p>One clear brief. Connected expertise.<br />Room to learn and improve.</p></div><div className="steps">{process.map((step,index) => <article key={step.title}><span>0{index+1}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></section>

    <section id="notes" className="band insight-section" aria-labelledby="notes-title"><div className="band-head"><div><p className="eyebrow">Thinking behind the work</p><h2 id="notes-title">Notes from INDE.</h2></div><Link className="text-link" href="/insights/">All notes <Arrow /></Link></div><InsightCards notes={insights} /></section>

    <section className="project-invitation band" aria-labelledby="invitation-title"><div data-reveal><p className="eyebrow">Good work starts with a conversation.</p><h2 id="invitation-title">Your next move.<br /><span>Let’s make it.</span></h2><Link className="button invitation-button" href="/contact/">Build your project brief <Arrow diagonal /></Link></div><Mark className="invitation-mark" /></section>
  </>;
}
