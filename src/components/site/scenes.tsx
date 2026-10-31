import type { ReactNode } from 'react';
import { BrandImage } from './BrandImage';
import { ServiceDiagram, ConnectedJourney } from './ServiceDiagram';
import { ServiceVisual, IdentityShowcase } from './ServiceVisual';

type SceneProps = { title?: string };
function Scene({ children, title }: { children: ReactNode; title?: string }) {
  return <div className="creative service-scene">{children}{title ? <span>{title}</span> : null}</div>;
}
export function SignalScene({ title }: SceneProps) { return <Scene title={title}><ServiceDiagram kind="strategy" /></Scene>; }
export function CampaignScene({ title }: SceneProps) { return <Scene title={title}><ServiceVisual kind="creative" /></Scene>; }
export function MeasureScene({ title }: SceneProps) { return <Scene title={title}><ServiceDiagram kind="growth" /></Scene>; }
export function SystemScene({ title }: SceneProps) { return <Scene title={title}><ServiceDiagram kind="automation" /></Scene>; }
export function WorldsScene({ title }: SceneProps) { return <Scene title={title}><BrandImage image="hero" /></Scene>; }
export function PathScene({ title }: SceneProps) { return <Scene title={title}><ConnectedJourney /></Scene>; }
export function SpecimenScene({ title }: SceneProps) { return <Scene title={title}><IdentityShowcase /></Scene>; }
export const serviceScenes = [SignalScene, CampaignScene, MeasureScene, SystemScene];
