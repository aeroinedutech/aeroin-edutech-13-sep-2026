import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { SiteChrome } from '@/components/revamp/site-chrome';
import { SITE } from '@/lib/revamp-data';
import {
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  organizationJsonLd,
} from '@/lib/seo';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const defaultTitle = 'Aeroin EduTech | Space Technology & Aerospace Programs';
const defaultDescription =
  'Aeroin EduTech — ISRO Registered Space Tutor. Practical, industry-aligned programs in space technology, aerospace, AI, robotics and satellite systems.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: defaultTitle,
  description: defaultDescription,
  applicationName: SITE_NAME,
  keywords: [
    'aerospace education',
    'space technology education',
    'aerospace engineering training',
    'STEM education',
    'rocketry workshops',
    'drone and UAV training',
    'space science programs',
    'CubeSat',
    'satellite systems',
    'Aeroin EduTech',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'en_IN',
    type: 'website',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription,
    images: [OG_IMAGE.url],
  },
  formatDetection: { telephone: false },
  themeColor: '#0A1640',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = organizationJsonLd(SITE.address, SITE);

  return (
    <html lang="en-IN" suppressHydrationWarning className={inter.variable}>
      <body className={`${inter.className} antialiased`}>
        <script
          type="application/ld+json"
          // Organization / EducationalOrganization details taken from the
          // contact page and footer so the markup stays accurate.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
