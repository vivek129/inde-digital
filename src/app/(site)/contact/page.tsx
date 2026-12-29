import { pageMetadata } from '../../../seo';
import { services } from '../../../content';
import { ContactForm } from '../../../components/site/ContactForm';
import { Action } from '../../../components/site/Editorial';

export const metadata = pageMetadata(
  '/contact/',
  'Start a Project | INDE Digital',
  'Prepare a project brief for INDE Digital. Choose your services, describe your goals and download a copy to share with the studio.',
);

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service: query } = await searchParams;
  const service = services.find((item) => item.key === query);

  return (
    <section className="ed-wrap ed-contact">
      <div className="ed-contact-intro">
        <h1>Start a project</h1>
        <p className="ed-lede">Create a project brief you can review, download and share with INDE Digital.</p>
        <div className="ed-contact-guide">
          <h2>What to include in your brief</h2>
          <ul>
            <li>A short introduction to your business and audience</li>
            <li>The outcome you want to achieve</li>
            <li>Your preferred timeline and budget range, if known</li>
          </ul>
        </div>
        <Action href="/services/" quiet>Explore services</Action>
      </div>
      <ContactForm key={service?.key ?? 'general'} initialService={service?.title} />
    </section>
  );
}
