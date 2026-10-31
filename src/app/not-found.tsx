import type { Metadata } from 'next';
import { SiteFooter, SiteHeader } from '../components/site/SiteFrame';
import { Arrow, Mark } from '../ui';

export const metadata: Metadata = {
  title: { absolute: 'Page not found | INDE DIGITAL' },
};

export default function NotFound() {
  return (
    <>
      <title>Page not found | INDE DIGITAL</title>
      <SiteHeader />
      <main className="page miss" id="main">
        <Mark />
        <p className="eyebrow">404 / An unexpected detour</p>
        <h1>
          This page
          <br />
          is not on the map.
        </h1>
        <a className="button primary" href="/">
          Back to the homepage <Arrow />
        </a>
      </main>
      <SiteFooter />
    </>
  );
}
