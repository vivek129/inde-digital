import { SiteFrame } from '../components/site/SiteFrame';
import { Action, Intro } from '../components/site/Editorial';

export const metadata = {
  title: 'Page not found | INDE Digital',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteFrame>
      <Intro label="404" title="Page not found">Check the address, or choose where to go next.</Intro>
      <div className="ed-wrap ed-actions ed-not-found-actions">
        <Action href="/">Go to the homepage</Action>
        <Action href="/services/" quiet>Explore services</Action>
      </div>
    </SiteFrame>
  );
}
