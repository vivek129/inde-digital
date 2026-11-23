import type { Metadata } from 'next';
import { insights } from '../../../content';
import { InsightCards } from '../../../components/site/InsightCards';
import { PageIntro } from '../../../components/site/StudioParts';
export const metadata: Metadata = {
  title: { absolute: 'Insights | INDE DIGITAL' },
};
export default function InsightsPage() {
  return (
    <>
      <PageIntro
        label="The studio notebook"
        title={
          <>
            Useful thoughts.
            <br />
            <span className="nd-accent">For the next decision.</span>
          </>
        }
        copy="Perspectives on building brands, making better digital experiences and connecting the work behind them."
      />
      <section
        className="nd-insights-index nd-wrap"
        aria-label="Articles from INDE"
      >
        <InsightCards notes={insights} headingLevel="h2" />
      </section>
    </>
  );
}
