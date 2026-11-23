'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Arrow, Logo } from '../../ui';
import { useMotion } from './motion';
import { nav } from './nav';
import { SiteMotion } from './SiteMotion';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menu.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const resize = () => {
      if (innerWidth > 800) setOpen(false);
    };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', outside);
    window.addEventListener('resize', resize);
    return () => {
      document.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', outside);
      window.removeEventListener('resize', resize);
    };
  }, [open]);
  return (
    <header
      className="nd-topbar"
      ref={header}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <noscript>
        <style>
          {
            '@media(max-width:800px){.nd-menu-toggle{display:none!important}.nd-nav{display:flex!important;position:static!important;flex-direction:row!important;flex-wrap:wrap;width:100%;font-size:14px!important;padding:16px 0!important;gap:12px 22px!important;border:0!important}}'
          }
        </style>
      </noscript>
      <Logo onClick={() => setOpen(false)} />
      <button
        type="button"
        ref={menu}
        className="nd-menu-toggle"
        aria-controls="main-navigation"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close' : 'Menu'}
        <span aria-hidden="true">{open ? '×' : '+'}</span>
      </button>
      <nav
        className={open ? 'nd-nav nd-nav-open' : 'nd-nav'}
        id="main-navigation"
        aria-label="Main navigation"
      >
        {nav
          .filter((item) => item.href !== '/contact/')
          .map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                pathname.startsWith(item.href.replace(/\/$/, ''))
                  ? 'page'
                  : undefined
              }
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        <Link
          className="nd-mobile-contact"
          href="/contact/"
          onClick={() => setOpen(false)}
        >
          Start a project <Arrow diagonal />
        </Link>
      </nav>
      <Link
        href="/contact/"
        className="nd-header-cta"
        onClick={() => setOpen(false)}
      >
        Start a project <Arrow diagonal />
      </Link>
    </header>
  );
}

export function SiteFooter() {
  const { enabled, reduced, ready, toggle } = useMotion();
  return (
    <footer className="nd-foot">
      <div className="nd-footer-invite nd-wrap">
        <p className="nd-eyebrow">A brand to build? A challenge to solve?</p>
        <Link href="/contact/">
          Let’s make it
          <br />
          <span>happen.</span>
          <Arrow diagonal />
        </Link>
        <p>
          Good work starts with a conversation.
          <br />
          Bring the ambition. We’ll help connect the rest.
        </p>
      </div>
      <div className="nd-footer-main nd-wrap">
        <div>
          <Logo />
          <p>
            Independent thinking.
            <br />
            Ideas into Impact.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          {nav.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="nd-footer-tools">
          <Link href="/brand/">
            Brand system <Arrow diagonal />
          </Link>
          <button
            type="button"
            disabled={!ready || reduced}
            onClick={toggle}
            aria-pressed={enabled}
            title={
              reduced
                ? 'Motion is disabled by your system preference'
                : undefined
            }
          >
            <i
              className={
                enabled ? 'nd-motion-dot nd-motion-dot-on' : 'nd-motion-dot'
              }
            />
            Motion {enabled ? 'on' : 'off'}
          </button>
          <a href="#main">Back to top ↑</a>
        </div>
      </div>
      <div className="nd-footer-bottom nd-wrap">
        <span>© {new Date().getFullYear()} INDE DIGITAL</span>
        <span>Brand · Creative · Performance · Automation</span>
      </div>
    </footer>
  );
}

export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="nd-site">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <SiteMotion>
        <main id="main" className="nd-main">
          {children}
        </main>
      </SiteMotion>
      <SiteFooter />
    </div>
  );
}
