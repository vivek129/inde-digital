'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { socialProfiles } from '../../social';
import { services } from '../../content';
import { Arrow, Logo } from '../../ui';
import { useMotion } from './motion';
import { nav } from './nav';
import { SiteMotion } from './SiteMotion';
import { WhatsAppContact } from './WhatsAppContact';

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
  const pathname = usePathname();
  const isContact = pathname === '/contact' || pathname === '/contact/';
  const { enabled, reduced, ready, toggle } = useMotion();
  const studioLinks = nav.filter(({ href }) => href !== '/services/' && href !== '/contact/');

  return (
    <footer className="nd-foot">
      <div className="ed-wrap">
        {!isContact && (
          <div className="nd-footer-invite">
            <div>
              <h2>What’s on your mind?</h2>
              <p>Turn a rough idea into a brief you can share.</p>
            </div>
            <Link className="ed-button" href="/contact/">Start a project <Arrow diagonal /></Link>
          </div>
        )}
        <div className="nd-footer-main">
          <div className="nd-footer-brand">
            <Logo />
            <p>Brand design, marketing, custom software and AI automation.</p>
            <div className="footer-socials">
              {socialProfiles.map(({ platform, href }) => (
                <a key={platform} href={href} target="_blank" rel="noopener noreferrer">{platform} <Arrow diagonal /></a>
              ))}
            </div>
          </div>
          <nav className="nd-footer-nav" aria-label="Footer navigation">
            <div>
              <h3><Link href="/services/">Services</Link></h3>
              <ul>
                {services.map((service) => (
                  <li key={service.key}><Link href={`/services/#${service.id}`}>{service.title}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Studio</h3>
              <ul>
                {studioLinks.map((item) => (
                  <li key={item.href}><Link href={item.href}>{item.href === '/about/' ? 'About INDE' : item.label}</Link></li>
                ))}
                <li><Link href="/brand/">Brand assets</Link></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="nd-footer-bottom">
          <span>© {new Date().getFullYear()} INDE Digital</span>
          <div className="nd-footer-tools">
            <button
              type="button"
              disabled={!ready || reduced}
              onClick={toggle}
              aria-pressed={enabled}
              title={reduced ? 'Motion is disabled by your system preference' : undefined}
            >
              <i aria-hidden="true" className={enabled ? 'nd-motion-dot nd-motion-dot-on' : 'nd-motion-dot'} />
              {ready ? (enabled ? 'Motion on' : 'Motion off') : 'Motion'}
            </button>
            <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="nd-site" id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <SiteMotion>
        <main id="main" className="nd-main">{children}</main>
      </SiteMotion>
      <SiteFooter />
      <WhatsAppContact />
    </div>
  );
}
