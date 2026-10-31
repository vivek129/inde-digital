'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useMotion } from './motion';

export function SiteMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { enabled, ready } = useMotion();

  useEffect(() => {
    if (!enabled || !ready) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    async function setup() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (disposed || !scope.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const root = scope.current;
      const media = gsap.matchMedia();
      media.add({ desktop: '(min-width: 981px)', reduce: '(prefers-reduced-motion: reduce)', all: 'all' }, (context) => {
        if (context.conditions?.reduce) return;
        const select = gsap.utils.selector(root);
        const lines = select('[data-hero-line]');
        if (lines.length) {
          gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } })
            .from(lines, { yPercent: 105, stagger: 0.12 }, 0)
            .from(select('[data-hero-copy]'), { opacity: 0, y: 20 }, 0.3)
            .from(select('[data-hero-art]'), { opacity: 0, y: 28, duration: 1.2 }, 0.15);
        }
        gsap.utils.toArray<HTMLElement>('.band-head, .intro, [data-reveal], .insight-card, .service-row', root).forEach((element) => {
          gsap.from(element, { y: 24, opacity: 0, duration: 0.7, ease: 'power2.out',
            scrollTrigger: { trigger: element, start: 'top 92%', once: true } });
        });
        gsap.utils.toArray<HTMLElement>('.steps', root).forEach((steps) => {
          gsap.from(steps.children, { y: 18, opacity: 0, stagger: 0.13, duration: 0.65,
            scrollTrigger: { trigger: steps, start: 'top 88%', once: true } });
        });
        gsap.utils.toArray<HTMLElement>('.connected-journey', root).forEach((journey) => {
          gsap.from(journey.children, { y: 16, opacity: 0, duration: 0.6, stagger: 0.15,
            scrollTrigger: { trigger: journey, start: 'top 88%', once: true } });
        });
        gsap.utils.toArray<SVGPathElement>('[data-flow-path]', root).forEach((path) => {
          const length = path.getTotalLength();
          gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 1, ease: 'power2.out',
            scrollTrigger: { trigger: path.closest('.service-diagram'), start: 'top 85%', once: true } });
        });
        if (context.conditions?.desktop) {
          gsap.utils.toArray<HTMLElement>('[data-parallax]', root).forEach((image) => {
            gsap.fromTo(image, { yPercent: -3 }, { yPercent: 3, ease: 'none',
              scrollTrigger: { trigger: image.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
          });
        }
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener('load', refresh);
        void document.fonts.ready.then(() => { if (!disposed) refresh(); });
        return () => {
          window.removeEventListener('load', refresh);
        };
      }, root);
      cleanup = () => media.revert();
    }
    // Content is visible in server HTML even when motion cannot initialize.
    void setup().catch(() => cleanup?.());
    return () => { disposed = true; cleanup?.(); };
  }, [enabled, ready, pathname]);

  return <div ref={scope} className="site-motion">{children}</div>;
}
