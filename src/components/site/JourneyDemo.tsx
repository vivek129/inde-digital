'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Arrow } from '../../ui';
import { useMotion } from './motion';

const stages = [
  {
    label: 'Get noticed',
    title: 'Start with the right attention.',
    copy: 'A clear brand and a relevant campaign give the right people a reason to stop. Search, social and content should carry the same promise.',
    service: 'growth',
    href: '/services/#performance-growth',
    link: 'Explore performance & growth',
  },
  {
    label: 'Make it count',
    title: 'Make the next step feel obvious.',
    copy: 'Bring that promise onto a focused website or landing page. Explain the offer, answer the useful questions and make an enquiry easy.',
    service: 'creative',
    href: '/services/#creative-content',
    link: 'Explore creative & content',
  },
  {
    label: 'Follow up',
    title: 'Keep the conversation moving.',
    copy: 'Capture the enquiry, route it to the right person and keep the CRM up to date. Automate the hand-offs, with human review where it matters.',
    service: 'automation',
    href: '/services/#ai-automation',
    link: 'Explore AI & automation',
  },
];

export function JourneyDemo() {
  const [active, setActive] = useState(0);
  const scope = useRef<HTMLDivElement>(null);
  const { enabled } = useMotion();
  const stage = stages[active];
  useEffect(() => {
    if (!enabled) return;
    let disposed = false;
    let revert: (() => void) | undefined;
    void import('gsap')
      .then(({ gsap }) => {
        if (disposed || !scope.current) return;
        const context = gsap.context(
          () =>
            gsap.fromTo(
              '[data-demo-content]',
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' },
            ),
          scope.current,
        );
        revert = () => context.revert();
      })
      .catch(() => {});
    return () => {
      disposed = true;
      revert?.();
    };
  }, [active, enabled]);

  return (
    <div className="nd-journey-demo" ref={scope}>
      <div
        className="nd-journey-controls"
        aria-label="Explore the customer journey"
      >
        {stages.map((item, index) => (
          <button
            type="button"
            key={item.label}
            aria-pressed={index === active}
            aria-controls="journey-example"
            onClick={() => setActive(index)}
          >
            <span aria-hidden="true">0{index + 1}</span>
            {item.label}
            <span className="nd-journey-control-arrow" aria-hidden="true">
              ↗
            </span>
          </button>
        ))}
      </div>
      <div className="nd-journey-content" id="journey-example">
        <div className="nd-journey-copy" data-demo-content>
          <p className="nd-eyebrow">One connected experience</p>
          <h3>{stage.title}</h3>
          <p>{stage.copy}</p>
          <Link className="nd-text-link nd-text-link-light" href={stage.href}>
            {stage.link}
            <Arrow />
          </Link>
        </div>
        <div
          className="nd-demo-window"
          data-demo-content
          aria-label="Illustrative customer journey"
        >
          <div className="nd-demo-top">
            <span className="nd-demo-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>
              INDE /{' '}
              {active === 0
                ? 'DISCOVERY'
                : active === 1
                  ? 'EXPERIENCE'
                  : 'CONNECTED WORKFLOW'}
            </span>
            <span className="nd-demo-tag">Illustration</span>
          </div>
          {active === 0 && (
            <div className="nd-demo-reach">
              <div className="nd-demo-search">
                <span aria-hidden="true">⌕</span> A solution to your next
                challenge
              </div>
              <div className="nd-demo-ad">
                <span>YOUR BRAND / SEARCH & SOCIAL</span>
                <strong>
                  The right message.
                  <br />
                  In the right place.
                </strong>
                <div className="nd-demo-ad-bottom">
                  <span>Discover what’s possible</span>
                  <span aria-hidden="true">↗</span>
                </div>
              </div>
              <div className="nd-demo-channel">
                <span>Brand message</span>
                <span>Campaign creative</span>
                <span>Relevant audience</span>
              </div>
            </div>
          )}
          {active === 1 && (
            <div className="nd-demo-convert">
              <div>
                <span>YOUR BRAND / LANDING PAGE</span>
                <strong>
                  A clear offer.
                  <br />A useful next step.
                </strong>
                <p>
                  One promise, from the campaign
                  <br />
                  to the page.
                </p>
                <span className="nd-demo-faux-button">
                  Make an enquiry <Arrow />
                </span>
              </div>
              <div className="nd-demo-form">
                <span>Let’s talk about your project</span>
                <i />
                <i />
                <i />
                <span className="nd-demo-form-line" />
              </div>
            </div>
          )}
          {active === 2 && (
            <div className="nd-demo-workflow">
              <div className="nd-demo-task">
                <span className="nd-task-symbol">↙</span>
                <div>
                  <strong>New enquiry</strong>
                  <span>Captured from your website</span>
                </div>
                <small>Received</small>
              </div>
              <div className="nd-task-connector" />
              <div className="nd-demo-task nd-demo-task-review">
                <span className="nd-task-symbol">✓</span>
                <div>
                  <strong>Qualify & review</strong>
                  <span>People guide the decisions</span>
                </div>
                <small>Human review</small>
              </div>
              <div className="nd-task-connector" />
              <div className="nd-demo-task">
                <span className="nd-task-symbol">→</span>
                <div>
                  <strong>CRM & follow-up</strong>
                  <span>The right owner, the next action</span>
                </div>
                <small>Connected</small>
              </div>
            </div>
          )}
        </div>
      </div>
      <noscript>
        <p className="nd-demo-fallback">
          A connected journey brings campaigns, landing pages and CRM follow-up
          together. <Link href="/services/">Explore the services →</Link>
        </p>
      </noscript>
    </div>
  );
}
