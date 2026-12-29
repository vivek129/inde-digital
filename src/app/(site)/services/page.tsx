import { pageMetadata } from '../../../seo';
import { services, type StudioServiceKey } from '../../../content';
import { Action, Intro } from '../../../components/site/Editorial';
import '../../../inner.css';

export const metadata = pageMetadata(
  '/services/',
  'Digital Marketing, Software & AI Services | INDE Digital',
  'Explore brand strategy, creative campaigns, paid media, custom software development, AI automation, AI agents and business automation from INDE Digital.',
);

const briefs: Record<StudioServiceKey, { intro?: string; scenario: string; example: string; action: string }> = {
  strategy: {
    intro: 'When customers ask what makes you different, does everyone on your team give the same answer? We talk to your audience and turn what we learn into a clear message, a visual identity and a guide to using both.',
    scenario: 'Positioning an architecture firm',
    example: 'An architecture firm wants to win more hotel projects. We’d interview past clients to learn why they chose the firm, then use that insight to rewrite its pitch and select portfolio projects that address hotel operators’ priorities.',
    action: 'Plan a brand project',
  },
  creative: {
    intro: 'Bring us a launch date or a blank content calendar. We’ll develop the idea, write the copy and make the ads, videos and web pages your audience will see.',
    scenario: 'Launching a skincare range',
    example: 'A skincare brand is introducing a three-step routine. We’d plan one shoot around the order of application, then turn the footage into a product demonstration, short social clips and a guide for the product page.',
    action: 'Discuss a creative brief',
  },
  growth: {
    intro: 'We connect search, paid ads and landing pages around one goal. You’ll see which campaigns bring in customers, what each enquiry costs and where we’d spend the next part of your budget.',
    scenario: 'Generating commercial solar enquiries',
    example: 'A solar installer wants to reach warehouse owners. We’d build a landing page for commercial search campaigns, capture roof size and location, and track which ads lead to site surveys and signed contracts.',
    action: 'Plan a campaign',
  },
  software: {
    scenario: 'Building a distributor ordering portal',
    example: 'A wholesale distributor receives orders by email and phone. A secure portal could show each retailer its agreed prices, available stock and previous orders. Confirmed orders would go straight into the warehouse system.',
    action: 'Plan a software project',
  },
  automation: {
    scenario: 'Processing supplier invoices',
    example: 'A finance team receives invoices in dozens of formats. AI could extract the supplier, purchase order number and line items. The system would compare them with purchasing records and flag discrepancies for a reviewer before payment.',
    action: 'Automate a task with AI',
  },
  agents: {
    scenario: 'Handling hotel booking requests',
    example: 'A hotel guest asks for adjoining rooms and a late check-in. An AI agent could check availability, explain the rate and reserve the rooms once the guest confirms. Requests outside hotel policy would go to reception.',
    action: 'Plan an AI agent',
  },
  business: {
    scenario: 'Onboarding a new consulting client',
    example: 'When a client signs a proposal, the workflow creates a project, assigns a delivery lead and schedules the first invoice. If the contract lacks a billing contact, the account manager gets a task before invoicing proceeds.',
    action: 'Map a business workflow',
  },
};

export default function ServicesPage() {
  return (
    <>
      <Intro label="Services" title="What can we help with?">
        Explore what we offer and see how each service could work for a business like yours.
      </Intro>
      <div className="ed-wrap studio-services">
        <nav className="studio-shortcuts" aria-label="Jump to a service">
          {services.map(({ key, id, title }) => (
            <a key={key} href={`#${id}`}>{title} <span aria-hidden="true">↓</span></a>
          ))}
        </nav>
        {services.map(({ key, id, title, items, description }, index) => (
          <section key={key} id={id} className={`studio-practice studio-${key}`} aria-labelledby={`${id}-title`}>
            <img
              src={`/studio/${key === 'automation' ? 'ai-task' : key}.webp`}
              alt=""
              width="440"
              height="440"
              loading={index ? 'lazy' : 'eager'}
            />
            <div>
              <h2 id={`${id}-title`}>{title}</h2>
              <p>{briefs[key].intro ?? description}</p>
              <details>
                <summary>What we offer</summary>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </details>
              <details>
                <summary>{briefs[key].scenario}</summary>
                <p>{briefs[key].example}</p>
              </details>
              <Action href={`/contact/?service=${key}`}>{briefs[key].action}</Action>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
