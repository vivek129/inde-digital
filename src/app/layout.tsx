import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '../styles.css';
import '../sections.css';
import '../brand.css';
import '../refinements.css';
import '../site.css';
import '../service-visuals.css';
import '../service-showcase.css';
import '../insights.css';
import { MotionProvider } from '../components/site/motion';

const manrope = localFont({
  src: '../../public/brand-assets/Manrope-variable-latin.woff2',
  display: 'swap',
  variable: '--font-manrope',
});

export const metadata: Metadata = {
  title: {
    default: 'INDE DIGITAL | Ideas Into Impact — Digital Growth, Creative & AI',
    template: '%s',
  },
  description:
    'INDE DIGITAL combines strategy, creative, performance marketing and AI-powered automation to turn ideas into measurable digital growth.',
  robots: { index: false, follow: false },
  icons: { icon: '/brand-assets/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#0B2347',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={manrope.variable} data-scroll-behavior="smooth">
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
