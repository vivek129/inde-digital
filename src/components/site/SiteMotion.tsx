'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useMotion } from './motion';

const reveals = [
  '.ed-service-index > li', '.ed-notes > li', '.studio-process li',
  '.studio-practice > div', '.studio-story', '.ed-work-feature', '.ed-case-gallery',
  '.ed-intro', '.studio-shortcuts', '.ed-contact-intro', '.ed-article-copy > section', '.questions > details', '.ed-brand-part',
].join(', ');

export function SiteMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { enabled } = useMotion();

  useEffect(() => {
    if (!enabled) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    async function setup() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      const root = scope.current;
      if (disposed || !root) return;
      gsap.registerPlugin(ScrollTrigger);

      const context = gsap.context(() => {
        const targets = Array.from(root.querySelectorAll<HTMLElement>(reveals));
        // Keep the scroll targets stationary while their contents move.
        const tops = targets.map(element => element.getBoundingClientRect().top);
        let column = 0;
        targets.forEach((element, index) => {
          column = tops[index] === tops[index - 1] ? column + 1 : 0;
          const entrance = gsap.fromTo(element,
            { opacity: 0.3, y: 38 },
            {
              opacity: 1, y: 0, duration: 0.85, delay: column * 0.08,
              ease: 'power3.out', paused: true, immediateRender: false,
              clearProps: 'transform,opacity',
            },
          );
          ScrollTrigger.create({
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            animation: entrance,
            toggleActions: 'restart complete restart complete',
          });
        });

        // Follow the scroll position even during slow scrolling and repeat visits.
        root.querySelectorAll<HTMLElement>('.studio-practice').forEach((panel, index) => {
          const image = panel.querySelector('img');
          if (!image) return;
          const tilt = index % 2 ? 6 : -6;
          gsap.fromTo(image,
            { yPercent: 12, rotation: tilt, scale: 0.86 },
            {
              yPercent: -10, rotation: -tilt / 2, scale: 1.04, ease: 'none',
              scrollTrigger: {
                trigger: panel,
                start: 'top bottom', end: 'bottom top', scrub: 0.45,
              },
            },
          );
        });
      }, root);

      // Accordions and late-loading fonts can move the remaining triggers.
      let frame = 0;
      const observer = new ResizeObserver(() => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => ScrollTrigger.refresh());
      });
      observer.observe(root);
      cleanup = () => {
        observer.disconnect();
        cancelAnimationFrame(frame);
        context.revert();
      };
    }

    void setup().catch(error => {
      cleanup?.();
      console.error('Unable to initialise scroll animations', error);
    });
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [enabled, pathname]);

  return <div ref={scope} className="nd-site-motion">{children}</div>;
}
