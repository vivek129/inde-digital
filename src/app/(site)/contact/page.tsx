import type { Metadata } from 'next';
import { Mark } from '../../../ui';
import { services } from '../../../content';
import { ContactForm } from '../../../components/site/ContactForm';

export const metadata: Metadata = { title: { absolute: 'Start a project | INDE DIGITAL' } };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const query = (await searchParams).service;
  const service = services.find(item => item.key === query);
  return <section className="contact section">
    <div className="contact-heading">
      <p className="eyebrow">Let’s make your next move</p>
      <h1>A good idea.<br /><em>A clear brief.</em></h1>
      <p>Tell us where you want to go.<br />We’ll start with what matters.</p>
      <div className="contact-expectations"><span>What to include</span><p>Your ambition, the challenge you’re facing, and the kind of help you need. It’s fine if you’re still working it out.</p></div>
      <Mark />
    </div>
    <div className="contact-body">
      <ContactForm key={service?.key ?? 'general'} initialService={service?.title} />
    </div>
  </section>;
}
