import './BannerScene.css';

export function BannerScene() {
  return (
    <div className="countryside" aria-hidden="true">
      <div className="road-scene">
        <img className="road-painting" src="/studio/road.webp" fetchPriority="high" alt="" />
        <div className="sky-bank sky-west" />
        <div className="sky-bank sky-east" />
        <svg viewBox="0 0 2172 724" preserveAspectRatio="none" className="road-traffic">
          <g transform="translate(1778 483) rotate(-3) scale(.95)">
            <ellipse cy="-4" rx="113" ry="5" fill="#453218" opacity=".35" />
            <image href="/studio/drive-3.webp" x="-126" y="-100" width="252" height="100" />
          </g>
        </svg>
      </div>
    </div>
  );
}
