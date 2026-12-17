'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { coreServices as services, type ServiceKey } from '../../content';
import { ServiceVisual } from './ServiceVisual';
import { useMotion } from './motion';

const editorial: Record<ServiceKey, { heading: string; copy: string; route: string[]; caption: string }> = {
  strategy: { heading: 'Make your brand unmistakable.', copy: 'Positioning, identity and messaging that give your business a clear, consistent voice.', route: ['Understand', 'Position', 'Express'], caption: 'Brand direction / Audience, positioning & identity' },
  creative: { heading: 'Give people a reason to stop.', copy: 'Social campaigns, video and digital content built around one recognisable idea.', route: ['Imagine', 'Create', 'Connect'], caption: 'Creative production / Social, campaign & video concepts' },
  growth: { heading: 'Turn attention into opportunity.', copy: 'Search, social and SEO connected to landing pages that turn interest into enquiries.', route: ['Reach', 'Convert', 'Improve'], caption: 'Performance / Search, social & landing pages' },
  automation: { heading: 'Let the right work flow.', copy: 'Connect enquiries, CRM and follow-up. Let AI assist the tasks, with people guiding the decisions.', route: ['Capture', 'Qualify', 'Follow up'], caption: 'Connected systems / Enquiries, CRM & follow-up' },
};

export function ServiceSpotlight() {
  const [active, setActive] = useState<ServiceKey>('strategy');
  const scope = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const previous = useRef(active);
  const { enabled } = useMotion();

  useEffect(() => {
    if (previous.current === active) return;
    previous.current = active;
    if (!enabled) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    void import('gsap').then(({ gsap }) => {
      if (disposed || !scope.current) return;
      const context = gsap.context(() => {
        gsap.fromTo('[role="tabpanel"]:not([hidden]) .spotlight-image', { opacity: 0, x: 18 }, { opacity: 1, x: 0, duration: .55, ease: 'power2.out' });
        gsap.fromTo('[role="tabpanel"]:not([hidden]) .spotlight-copy', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .45, ease: 'power2.out' });
      }, scope.current);
      cleanup = () => context.revert();
    }).catch(() => {});
    return () => { disposed = true; cleanup?.(); };
  }, [active, enabled]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === 'ArrowRight') next = (index + 1) % services.length;
    else if (event.key === 'ArrowLeft') next = (index + services.length - 1) % services.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = services.length - 1;
    else return;
    event.preventDefault();
    setActive(services[next].key);
    tabs.current[next]?.focus();
  }

  return <div className="service-spotlight" ref={scope} data-reveal>
    <div className="spotlight-tabs" role="tablist" aria-label="Explore INDE services">
      {services.map((service, index) => <button key={service.key} ref={node => { tabs.current[index] = node; }} type="button" role="tab" id={`service-tab-${service.key}`} aria-controls={`service-panel-${service.key}`} aria-selected={active === service.key} tabIndex={active === service.key ? 0 : -1} onClick={() => setActive(service.key)} onKeyDown={event => onKeyDown(event, index)}><span className="spotlight-tab-dot" aria-hidden="true" />{service.title}</button>)}
    </div>
    {services.map((service, panelIndex) => <div key={service.key} role="tabpanel" id={`service-panel-${service.key}`} aria-labelledby={`service-tab-${service.key}`} hidden={active !== service.key} tabIndex={0} className="spotlight-panel">
      <div className="spotlight-copy"><p className="spotlight-overline"><span aria-hidden="true">0{panelIndex + 1} / </span>{service.title}</p><h3>{editorial[service.key].heading}</h3><p className="spotlight-description">{editorial[service.key].copy}</p><p className="spotlight-specialties">{service.items.slice(0, 3).join(' / ')}</p><div className="spotlight-actions"><Link className="spotlight-link" href={`/services/#${service.id}`}>Explore {service.key === 'growth' ? 'performance' : service.key === 'automation' ? 'automation' : service.key}<span aria-hidden="true">↗</span></Link><Link className="service-brief-link" href={`/contact/?service=${service.key}`}>Build a brief for this service <span aria-hidden="true">→</span></Link></div><ol className="service-route" aria-label={`${service.title}: ${editorial[service.key].route.join(', then ')}`}>{editorial[service.key].route.map(step => <li key={step}><span aria-hidden="true" />{step}</li>)}</ol></div>
      <figure className="spotlight-image"><ServiceVisual kind={service.key} /><figcaption>{editorial[service.key].caption}</figcaption></figure>
    </div>)}
    <noscript><div className="spotlight-fallback">{services.slice(1).map(service => <p key={service.key}><Link href={`/services/#${service.id}`}>{service.title}: {service.statement} →</Link></p>)}</div></noscript>
  </div>;
}

