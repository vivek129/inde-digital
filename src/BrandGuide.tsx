import { Intro } from './components/site/Editorial';
import { SiteFrame } from './components/site/SiteFrame';
import { Arrow } from './ui';

const logos = [
  ['Horizontal logo', 'horizontal-color', false],
  ['Stacked logo', 'stacked-color', false],
  ['Symbol', 'symbol-orange', false],
  ['Wordmark', 'wordmark-navy', false],
  ['Logo for dark backgrounds', 'horizontal-white', true],
  ['Social avatar', 'avatar', true],
] as const;

const applications = [
  ['LinkedIn banner', 'linkedin-banner'],
  ['Social post', 'social-post'],
  ['Story', 'social-story'],
  ['Presentation cover', 'presentation-cover'],
  ['Proposal cover', 'proposal-cover'],
  ['Business card front', 'business-card-front'],
  ['Business card back', 'business-card-back'],
] as const;

const colours = [
  ['INDE Orange', '#FF6200'], ['Navy', '#0B2347'], ['White', '#FFFFFF'],
  ['Off white', '#F7F7F5'], ['Soft orange', '#FFF0E8'], ['Grey', '#667085'],
] as const;

export default function BrandGuide() {
  return (
    <SiteFrame>
      <Intro label="Identity reference" title="INDE brand assets" back={{ href: '/work/inde-in-motion/', label: 'The INDE identity' }}>
        Download the original logo files, colour values and templates used by the studio.
      </Intro>
      <div className="ed-wrap ed-service-layout">
        <nav className="ed-toc" aria-label="Brand guide sections">
          <p className="ed-label">On this page</p>
          <a href="#logos">Logos</a><a href="#colour">Colour</a><a href="#type-motion">Typography and motion</a><a href="#templates">Templates</a>
          <a href="/brand-assets/brand-guidelines.md" download>Download full guidelines ↓</a>
        </nav>
        <div>
          <section className="ed-practice ed-brand-part" id="logos">
            <h2>Logos</h2>
            <p>Use SVG for print and web layouts and PNG for everyday tools. Leave at least one dot-height of space around the mark. Use the symbol on its own where the full lockup would be too small.</p>
            <ul className="ed-logo-list">{logos.map(([title, file, dark]) => (
              <li key={file}>
                <div className={dark ? 'ed-logo-sample ed-logo-sample-dark' : 'ed-logo-sample'}><img src={`/brand-assets/${file}.svg`} alt="" loading="lazy" /></div>
                <div><h3>{title}</h3><a href={`/brand-assets/${file}.svg`} download aria-label={`Download ${title} SVG`}>SVG ↓</a><a href={`/brand-assets/${file}.png`} download aria-label={`Download ${title} PNG`}>PNG ↓</a></div>
              </li>
            ))}</ul>
          </section>
          <section className="ed-practice ed-brand-part" id="colour">
            <h2>Colour</h2>
            <p>Use navy for reading text and orange for emphasis. Pair orange surfaces with navy text for contrast.</p>
            <ul className="ed-colour-list">{colours.map(([name, hex]) => <li key={hex}><div style={{ background: hex }} /><strong>{name}</strong><code>{hex}</code></li>)}</ul>
          </section>
          <section className="ed-practice ed-brand-part" id="type-motion">
            <h2>Typography and motion</h2>
            <div className="ed-type-sample" aria-hidden="true"><strong>Aa</strong><span>Manrope</span></div>
            <p>Use Manrope 800 for display, 700 for headings and 400–500 for body text. Keep body text at least 16px on screen.</p>
            <p>Use short transitions to show a state change or draw attention to a new section. Respect the visitor’s reduced-motion preference.</p>
            <a className="ed-link" href="/brand-assets/Manrope-variable-latin.woff2" download>Download Manrope <Arrow /></a>
          </section>
          <section className="ed-practice ed-brand-part" id="templates">
            <h2>Templates</h2>
            <p>Replace the sample contact and project details before publishing.</p>
            <ul className="ed-template-list">{applications.map(([title, file]) => (
              <li key={file}><img src={`/brand-assets/${file}.png`} alt="" loading="lazy" /><strong>{title}</strong><a className="ed-link" href={`/brand-assets/${file}.svg`} download aria-label={`Download ${title} template`}>Download SVG <Arrow /></a></li>
            ))}</ul>
          </section>
        </div>
      </div>
    </SiteFrame>
  );
}
