import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '../sections/stay-in-the-loop/style.css';
import '../resources.css';
import '../website.css';
import { MotionProvider } from '../components/site/motion';
import { indexable, siteUrl } from '../seo';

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
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  verification: { google: 'RQgo9AVVWf-9R8MtG1jnID2ZrKc_ZECYeXQY4WvkkaY' },
  robots: { index: indexable, follow: indexable, 'max-image-preview': 'large' },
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
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        ` }} />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WGS5PKMC" />
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WGS5PKMC"
            title="Google Tag Manager"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
