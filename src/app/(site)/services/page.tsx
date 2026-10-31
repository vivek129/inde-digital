import type { Metadata } from 'next';
import Link from 'next/link';
import { services } from '../../../content';
import { ServiceVisual } from '../../../components/site/ServiceVisual';
import { ConnectedJourney } from '../../../components/site/ServiceDiagram';

export const metadata: Metadata = { title: { absolute: 'Services | INDE DIGITAL' } };

export default function ServicesPage() {
  return <>
    <header className="intro"><p className="eyebrow">What we do</p><h1>Build the brand.<br />Connect the growth.</h1><p className="lede">Brand strategy, creative content, performance marketing and AI automation. Start with one practice, or connect them around your business challenge.</p></header>
    <nav className="service-index" aria-label="Jump to a service">{services.map((service, index) => <a href={`#${service.id}`} key={service.key}><span className="service-index-num" aria-hidden="true">0{index + 1}</span><span>{service.title}</span><span aria-hidden="true">↓</span></a>)}</nav><section className="band service-details" aria-label="INDE services">{services.map((service, index) => <article id={service.id} className={`service-detail service-detail-${service.key}`} key={service.key}><div className="service-detail-copy" data-reveal><p className="eyebrow"><span aria-hidden="true">0{index + 1} / </span>{service.title}</p><h2>{service.statement}</h2><p>{service.description}</p><h3>What we can help with</h3><ul className="service-item-list">{service.items.map(item => <li key={item}>{item}</li>)}</ul><div className="deliverable-note"><span>What we make</span><p>{service.deliverable}</p></div><Link className="text-link" href={`/contact/?service=${service.key}`}>Talk to us about {service.key === 'growth' ? 'growth' : service.key} <span aria-hidden="true">↗</span></Link></div><div className="service-detail-visual" data-reveal><ServiceVisual kind={service.key} /><p className="service-visual-caption">{service.key === 'strategy' ? 'A strategy workspace: audience, positioning and a visual identity.' : service.key === 'creative' ? 'Campaign concept: social content, digital design and video.' : service.key === 'growth' ? 'Campaign workspace: search, social and an enquiry landing page.' : 'A CRM workspace connecting new enquiries, review and follow-up.'}</p></div></article>)}</section>
    <section className="band connection-band"><div className="band-head"><div><p className="eyebrow">Better connected</p><h2>One plan.<br />Connected delivery.</h2></div><p>Each practice solves a different part of the journey. The strongest connection starts with a clear brief.</p></div><ConnectedJourney /></section>
  </>;
}



