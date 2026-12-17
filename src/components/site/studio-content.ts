import type { ServiceKey } from '../../content';

export const serviceStories: Record<
  ServiceKey,
  {
    need: string;
    headline: string;
    summary: string;
    outcome: string;
    linkLabel: string;
    alt: string;
  }
> = {
  strategy: {
    need: 'I need a clearer brand',
    headline: 'Give your business a clear point of view.',
    summary:
      'Positioning, identity and messaging that make you recognisable—and give people a reason to choose you.',
    outcome: 'A brand your team can use with confidence.',
    linkLabel: 'Start a brand project',
    alt: 'Three-dimensional identity cards, colour swatches and an alignment frame in orange, navy and white',
  },
  creative: {
    need: 'I need better content',
    headline: 'Make work worth paying attention to.',
    summary:
      'Campaign ideas, social content, video and websites that carry your brand across the places people actually spend time.',
    outcome: 'A consistent idea, made for each channel.',
    linkLabel: 'Start a creative project',
    alt: 'Three-dimensional film frame, play symbol, campaign cards and a curled filmstrip',
  },
  growth: {
    need: 'I need more qualified enquiries',
    headline: 'Turn the right attention into action.',
    summary:
      'Paid media, SEO and landing pages designed as one customer journey. Test what works, learn, and build on it.',
    outcome: 'A clearer path from discovery to enquiry.',
    linkLabel: 'Start a growth project',
    alt: 'Three-dimensional search window, ascending orange bars and a circular conversion target',
  },
  automation: {
    need: 'I need a smoother workflow',
    headline: 'Keep good opportunities moving.',
    summary:
      'Connect enquiries, CRM and follow-up. Use AI to help with repetitive work, with people in control of the decisions.',
    outcome: 'Less copying, chasing and falling through gaps.',
    linkLabel: 'Start an automation project',
    alt: 'Three-dimensional enquiry, review and record modules connected by an orange cable and a transparent review gate',
  },
};

export const studioFaqs = [
  {
    question: 'Can we start with just one service?',
    answer:
      'Yes. Start with the challenge you need to solve. That might be a brand identity, a campaign, a website or a single workflow. We connect other services only when they support the brief.',
  },
  {
    question: 'Can you work with our existing brand or team?',
    answer:
      'Yes. A project can build on an existing identity, support your internal marketing team or bring several disciplines together. The first step is understanding what is already working and where you need help.',
  },
  {
    question: 'What should we have ready before starting?',
    answer:
      'A business goal and some context are enough to begin. Share what you want to change, who you need to reach and any timing constraints. You do not need a polished brief.',
  },
  {
    question: 'How do we know which kind of automation we need?',
    answer:
      'Use business automation for predictable steps like sending a reminder after a booking. AI automation can interpret a free-form email. An AI agent can ask follow-up questions, check availability and book a slot with permission.',
  },
];
