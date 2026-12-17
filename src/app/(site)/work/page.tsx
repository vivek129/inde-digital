import type { Metadata } from 'next';
import { Intro, WorkFeature } from '../../../components/site/Editorial';

export const metadata: Metadata = {
  title: { absolute: 'Work | INDE Digital' },
};

export default function WorkPage() {
  return (
    <>
      <Intro title="Our work">A look inside the studio, starting with our own identity.</Intro>
      <section className="ed-wrap ed-section ed-work-index" aria-label="Studio case study">
        <WorkFeature />
      </section>
    </>
  );
}
