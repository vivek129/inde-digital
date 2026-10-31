import type { ServiceKey } from '../../content';
import { BrandImage } from './BrandImage';
import { Mark } from '../../ui';

export function ServiceVisual({ kind }: { kind: ServiceKey }) {
  return <div className={`service-image service-image-${kind}`}><BrandImage image={kind} /></div>;
}

export function IdentityShowcase() {
  return <div className="identity-showcase" role="img" aria-label="INDE brand identity: the original orange symbol, navy wordmark, Manrope typeface and digital colour palette."><div className="identity-showcase-heading"><span>INDE DIGITAL</span><span>Brand system / Studio project</span></div><div className="identity-showcase-body"><p>Ideas Into<br /><strong>Impact.</strong></p><Mark className="identity-showcase-mark" /></div><div className="identity-showcase-bottom"><span>Manrope / Aa Bb Cc</span><span className="identity-swatches"><i /><i /><i /></span></div></div>;
}
