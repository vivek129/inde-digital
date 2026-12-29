import { pageMetadata } from '../../../seo';
import { Intro, NotesIndex } from '../../../components/site/Editorial';

export const metadata = pageMetadata(
  '/insights/',
  'Marketing, Design & Automation Insights | INDE Digital',
  'Read practical guides on planning a campaign, choosing your first business automation and adapting a logo for digital and print formats.',
);

export default function InsightsPage() {
  return (
    <>
      <Intro title="Notes from the studio">Short reads for anyone planning a campaign, refreshing a logo or sorting out a busy inbox.</Intro>
      <section className="ed-wrap ed-section ed-reading-index" aria-label="All insights">
        <NotesIndex />
      </section>
    </>
  );
}
