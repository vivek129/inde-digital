'use client';

import { useMotion } from './motion';

export function StudioAnimation() {
  const { enabled } = useMotion();
  return (
    <picture>
      {enabled && <source media="(max-width: 640px)" srcSet="/studio/inde-studio-small.gif" />}
      <img
        className="studio-panorama"
        src={enabled ? '/studio/inde-studio.gif' : '/studio/inde-studio.webp'}
        alt="The INDE logo connects a fan of brand colours, a campaign megaphone, a code window and an AI assistant through four automated paths."
        width={1120}
        height={500}
      />
    </picture>
  );
}
