import type { Metadata } from 'next';
import Link from 'next/link';
import { services } from '../../../content';
import { ContactForm } from '../../../components/site/ContactForm';
import { Mark } from '../../../ui';
export const metadata: Metadata = {
  title: { absolute: 'Start a project | INDE DIGITAL' },
};
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const query = (await searchParams).service;
  const service = services.find((item) => item.key === query);
  return (
    <section className="nd-contact nd-wrap">
      <div className="nd-contact-intro">
        <Link className="nd-back" href="/services/">
          ← Explore services
        </Link>
        <p className="nd-eyebrow">Start a project</p>
        <h1>
          What would you
          <br />
          like to <span className="nd-accent">change?</span>
        </h1>
        <p>
          A sharper brand. A stronger campaign. A simpler workflow. Tell us what
          you’re working towards.
        </p>
        <div className="nd-contact-guide">
          <h2>A little context goes a long way.</h2>
          <ul>
            <li>What does your business do?</li>
            <li>What would you like to improve?</li>
            <li>Any timings we should know about?</li>
          </ul>
          <p>You don’t need all the answers to get started.</p>
        </div>
        <Mark />
      </div>
      <div className="nd-contact-form">
        <ContactForm
          key={service?.key ?? 'general'}
          initialService={service?.title}
        />
      </div>
    </section>
  );
}
