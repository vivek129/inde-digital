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
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (disposed || !scope.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const root = scope.current;
      const media = gsap.matchMedia();
      media.add(
        '(prefers-reduced-motion: no-preference)',
        () => {
          const select = gsap.utils.selector(root);
          if (select('[data-hero-line]').length) {
            gsap
              .timeline({ defaults: { ease: 'power3.out' } })
              .from(
                select('[data-hero-line]'),
                { y: 28, opacity: 0, duration: 0.8, stagger: 0.12 },
                0,
              )
              .from(
                select('[data-hero-copy]'),
                { y: 16, opacity: 0, duration: 0.65, stagger: 0.08 },
                0.2,
              )
              .from(
                select('[data-hero-art]'),
                { y: 22, opacity: 0, duration: 1 },
                0.1,
              );
          }
          gsap.utils
            .toArray<HTMLElement>('[data-reveal]', root)
            .forEach((element) => {
              gsap.from(element, {
                y: 20,
                opacity: 0,
                duration: 0.65,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: element,
                  start: 'top 94%',
                  once: true,
                },
              });
            });
          const refresh = () => ScrollTrigger.refresh();
          window.addEventListener('load', refresh);
          void document.fonts.ready.then(() => {
            if (!disposed) refresh();
          });
          return () => window.removeEventListener('load', refresh);
        },
        root,
      );
      cleanup = () => media.revert();
    }
    void setup().catch(() => cleanup?.());
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [enabled, ready, pathname]);
  return (
    <div ref={scope} className="nd-site-motion">
      {children}
    </div>
  );
}
