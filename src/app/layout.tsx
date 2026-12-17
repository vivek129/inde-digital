import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '../sections/stay-in-the-loop/style.css';
import '../resources.css';
import '../website.css';
import { MotionProvider } from '../components/site/motion';

const manrope = localFont({
  src: '../../public/brand-assets/Manrope-variable-latin.woff2',
  display: 'swap',
  variable: '--font-manrope',
});

export const metadata: Metadata = {
  title: {
    default: 'INDE Digital | Brand, Marketing, Custom Software & AI',
    template: '%s',
  },
  description:
    'INDE Digital builds brands, runs campaigns and develops custom software, AI agents and automation for business teams.',
  robots: { index: false, follow: false },
  icons: { icon: '/brand-assets/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#fcf9f7',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={manrope.variable} data-scroll-behavior="smooth">
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
