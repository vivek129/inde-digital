'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Arrow, Logo } from '../../ui';
import { useMotion } from './motion';
import { nav } from './nav';
import { SiteMotion } from './SiteMotion';

function isCurrent(pathname: string, href: string) {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return path === href || path.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); menu.current?.focus(); }
    };
    const resize = () => { if (window.innerWidth > 800) setOpen(false); };
    const outside = (event: PointerEvent) => { if (!header.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', outside);
    window.addEventListener('resize', resize);
    return () => { document.removeEventListener('keydown', close); document.removeEventListener('pointerdown', outside); window.removeEventListener('resize', resize); };
  }, [open]);

  return (
    <header className="topbar" ref={header} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
      <noscript><style>{'@media(max-width:800px){.site-shell .menu-toggle{display:none}.site-shell .topnav{display:flex;position:static;flex-direction:row;flex-wrap:wrap;width:100%;padding:20px 0;font-size:14px;border:0;gap:16px}}'}</style></noscript>
      <Logo onClick={() => setOpen(false)} />
      <button ref={menu} type="button" className="menu-toggle" aria-controls="main-navigation" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '×' : '+'}</span>
      </button>
      <nav id="main-navigation" aria-label="Main navigation" className={open ? 'topnav open' : 'topnav'}>
        {nav.map((item) => (
          <Link key={item.href} href={item.href} aria-current={isCurrent(pathname, item.href) ? 'page' : undefined} onClick={() => setOpen(false)}>
            {item.label}
          </Link>
        ))}
      </nav>
      <Link className="nav-cta" href="/contact/" onClick={() => setOpen(false)}>
        Start a project <Arrow diagonal />
      </Link>
    </header>
  );
}

export function SiteFooter() {
  const { enabled, reduced, ready, toggle } = useMotion();

  return (
    <footer className="foot">
      <div className="foot-main">
        <Logo />
        <p>Ideas Into Impact.</p>
        <nav aria-label="Footer navigation">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="foot-bottom">
        <span>© {new Date().getFullYear()} INDE DIGITAL</span>
        <Link href="/brand/">
          Brand system <Arrow diagonal />
        </Link>
        <button type="button" onClick={toggle} aria-pressed={enabled} disabled={!ready || reduced} title={reduced ? 'Motion is disabled by your system preference' : undefined}>
          Motion {enabled ? 'on' : 'off'}
        </button>
        <a href="#main">Back to top ↑</a>
      </div>
    </footer>
  );
}

export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <SiteMotion><main id="main" className="page">{children}</main></SiteMotion>
      <SiteFooter />
    </div>
  );
}
