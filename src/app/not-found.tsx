import Link from 'next/link';
import { SiteFrame } from '../components/site/SiteFrame';
import { Arrow, Mark } from '../ui';
export default function NotFound() {
  return (
    <SiteFrame>
      <section className="nd-not-found nd-wrap">
        <Mark />
        <p className="nd-eyebrow">404 / A small detour</p>
        <h1>
          This page has
          <br />
          moved out of view.
        </h1>
        <p>Try the homepage or explore the services to find your way.</p>
        <div>
          <Link href="/" className="nd-button">
            Back to the homepage <Arrow />
          </Link>
          <Link href="/services/" className="nd-text-link">
            Explore services <Arrow />
          </Link>
        </div>
      </section>
    </SiteFrame>
  );
}
