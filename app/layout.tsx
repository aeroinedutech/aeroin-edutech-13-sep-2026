import './globals.css';
import type { Metadata } from 'next';
import { Inter, Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { SiteChrome } from '@/components/revamp/site-chrome';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-outfit',
});
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jakarta',
});
const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-jetbrains',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  ),
  title: 'Aeroin EduTech | Space Technology & Aerospace Programs',
  description:
    'Aeroin EduTech — ISRO Registered Space Tutor. Practical, industry-aligned programs in space technology, aerospace, AI, robotics and satellite systems.',
  keywords: [
    'space technology',
    'aerospace engineering',
    'AI programs',
    'robotics',
    'CubeSat',
    'rocket propulsion',
    'earth observation',
    'planetary exploration',
    'research internship',
    'Aeroin EduTech',
  ],
  openGraph: {
    title: 'Aeroin EduTech | Space Technology & Aerospace Programs',
    description:
      'Learn space technology, aerospace engineering, AI, robotics, satellite technology and planetary exploration with Aeroin EduTech.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${outfit.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className={`${jakarta.className} antialiased`}>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
