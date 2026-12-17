import type { Metadata } from 'next';
import { Intro, NotesIndex } from '../../../components/site/Editorial';

export const metadata: Metadata = {
  title: { absolute: 'Insights | INDE Digital' },
};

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
