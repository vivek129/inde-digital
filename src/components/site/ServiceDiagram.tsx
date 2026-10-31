import type { ReactNode } from 'react';
import type { ServiceKey } from '../../content';

function Connector({ branch = false }: { branch?: boolean }) {
  return <svg className="diagram-connector" viewBox="0 0 360 44" preserveAspectRatio="none" aria-hidden="true"><path data-flow-path vectorEffect="non-scaling-stroke" d={branch ? 'M60 1 V16 Q60 22 68 22 H172 Q180 22 180 30 V43 M180 1 V43 M300 1 V16 Q300 22 292 22 H188 Q180 22 180 30' : 'M180 1 V43'} /><path vectorEffect="non-scaling-stroke" d="m175 36 5 7 5-7" /></svg>;
}

function Node({ children, primary = false }: { children: ReactNode; primary?: boolean }) {
  return <div className={`diagram-node${primary ? ' diagram-node-primary' : ''}`}>{children}</div>;
}

const descriptions: Record<ServiceKey, string> = {
  strategy: 'Audience, market and business goals inform brand positioning, which guides identity, messaging and a channel plan.',
  creative: 'A campaign brief becomes a core creative idea, adapted into social content, video and website creative.',
  growth: 'Search ads, social ads and SEO bring people to a landing page. Enquiries are qualified and passed to a CRM. Measurement informs the next test.',
  automation: 'A website enquiry or email is qualified, reviewed by a person when needed, added to the CRM and connected to a follow-up workflow.',
};

export function ServiceDiagram({ kind }: { kind: ServiceKey }) {
  return (
    <div className={`service-diagram diagram-${kind}`} role="img" aria-label={descriptions[kind]}>
      <div className="diagram-topline"><span>INDE / {kind === 'growth' ? 'Performance' : kind === 'automation' ? 'Connected workflows' : kind === 'creative' ? 'Campaign production' : 'Brand direction'}</span><span className="diagram-status">{kind === 'growth' ? 'Test & improve' : kind === 'automation' ? 'Human oversight' : 'One clear idea'}</span></div>
      {kind === 'strategy' && <><div className="diagram-inputs"><Node>Audience</Node><Node>Market</Node><Node>Business goals</Node></div><Connector branch /><Node primary><strong>Brand positioning</strong><small>Who you are. Why you matter.</small></Node><Connector /><div className="diagram-inputs"><Node>Identity</Node><Node>Messaging</Node><Node>Channel plan</Node></div></>}
      {kind === 'creative' && <><Node>Campaign brief</Node><Connector /><Node primary><strong>One creative idea</strong><small>A consistent story across channels.</small></Node><Connector /><div className="diagram-inputs"><Node>Social</Node><Node>Video</Node><Node>Website</Node></div></>}
      {kind === 'growth' && <><div className="diagram-inputs"><Node>Search ads</Node><Node>Social ads</Node><Node>SEO</Node></div><Connector branch /><Node primary><strong>Landing page</strong><small>A clear offer. A useful next step.</small></Node><Connector /><div className="diagram-pipeline"><Node>Enquiry</Node><span aria-hidden="true">→</span><Node>Qualify</Node><span aria-hidden="true">→</span><Node>CRM</Node></div></>}
      {kind === 'automation' && <><div className="diagram-inputs diagram-inputs-two"><Node>Website enquiry</Node><Node>Email</Node></div><Connector /><Node primary><strong>Qualify & route</strong><small>AI-assisted, with defined rules.</small></Node><Connector /><div className="review-gate"><span aria-hidden="true">✓</span><span>Human review<small>When judgment is needed</small></span></div><Connector /><div className="diagram-inputs diagram-inputs-two"><Node>CRM update</Node><Node>Follow-up</Node></div></>}
      <div className="diagram-bottomline">{kind === 'growth' ? 'Measure → Learn → Improve the next campaign' : kind === 'automation' ? 'Connect the task. Keep people in control.' : kind === 'strategy' ? 'A brand system your team can use.' : 'Adapt the format. Keep the brand consistent.'}</div>
    </div>
  );
}

export function ConnectedJourney() {
  const stages = [
    { name: 'Brand direction', detail: 'Audience · Positioning · Identity', key: 'strategy' },
    { name: 'Campaign creative', detail: 'Social · Video · Website', key: 'creative' },
    { name: 'Reach & convert', detail: 'Paid media · SEO · Enquiries', key: 'growth' },
    { name: 'Connect & follow up', detail: 'Qualification · CRM · Automation', key: 'automation' },
  ] as const;
  return <ol className="connected-journey" aria-label="How INDE connects its services">{stages.map((stage, index) => <li key={stage.key} data-journey-step><span className="journey-label">{index === 0 ? 'Start with clarity' : index === 1 ? 'Make it visible' : index === 2 ? 'Make it actionable' : 'Keep it connected'}</span><strong>{stage.name}</strong><p>{stage.detail}</p>{index < stages.length - 1 && <span className="journey-arrow" aria-hidden="true">→</span>}</li>)}</ol>;
}
