import { pageMetadata } from '../../../seo';
import { Intro, WorkFeature } from '../../../components/site/Editorial';

export const metadata = pageMetadata(
  '/work/',
  'Studio Work & Case Studies | INDE Digital',
  'Explore INDE Digital’s studio work, including the handwritten logo, visual identity and brand templates behind our own website.',
);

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
