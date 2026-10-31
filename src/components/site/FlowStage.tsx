import { BrandImage } from './BrandImage';

export function FlowStage({ caption = 'Websites. Social campaigns. Connected growth.' }: { caption?: string }) {
  return (
    <figure className="stage-frame" data-hero-art>
      <div className="stage-image" data-parallax><BrandImage image="hero" priority sizes="100vw" /></div>
      <span className="stage-label">INDE / Digital campaign concept</span>
      <figcaption><span>{caption}</span><span aria-hidden="true">↗</span></figcaption>
    </figure>
  );
}
