import type { Metadata } from 'next';
import { insights } from '../../../content';
import { InsightCards } from '../../../components/site/InsightCards';

export const metadata: Metadata = { title: { absolute: 'Insights | INDE DIGITAL' } };

export default function InsightsPage() {
  return (
    <>
      <header className="intro">
        <p className="eyebrow">Insights</p>
        <h1>Notes for the next decision.</h1>
        <p className="lede">Perspectives on brand, digital growth and the systems that connect them.</p>
      </header>
      <section className="band insight-section"><InsightCards notes={insights} headingLevel="h2" /></section>
    </>
  );
}
