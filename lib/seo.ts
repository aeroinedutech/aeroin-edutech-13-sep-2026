import type { Metadata } from 'next';

/** Canonical production origin. Override with NEXT_PUBLIC_SITE_URL if needed. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://aeroinedutech.in'
).replace(/\/$/, '');

export const SITE_NAME = 'Aeroin EduTech';

export const SITE_TAGLINE =
  'Space Technology & Aerospace Education';

export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: 'Aeroin EduTech — space technology and aerospace education programs',
};

export type PageMetaInput = {
  /** Full, unique page title (already includes the brand). */
  title: string;
  description: string;
  /** Route path, e.g. '/about'. Used for the canonical URL. */
  path: string;
  keywords?: string[];
  /** Set to false for utility pages that should not be indexed. */
  index?: boolean;
};

/**
 * Builds consistent per-page metadata: unique title/description, canonical URL,
 * Open Graph and Twitter card with the shared social image.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  index = true,
}: PageMetaInput): Metadata {
  const canonical = path === '/' ? '/' : path;
  const url = `${SITE_URL}${canonical === '/' ? '' : canonical}`;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: 'website',
      locale: 'en_IN',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/* ── Structured data ─────────────────────────────────────────────────────── */

export function organizationJsonLd(address: readonly string[], site: {
  email: string;
  phone: string;
  facebook: string;
  instagram: string;
  linkedin: string;
  twitter: string;
  youtube: string;
  map: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'Organization'],
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: 'Aeroin SpaceTech Pvt. Ltd.',
    url: SITE_URL,
    logo: `${SITE_URL}/assets/logo-dark.png`,
    image: `${SITE_URL}${OG_IMAGE.url}`,
    description:
      'Aeroin EduTech is the education division of Aeroin SpaceTech Pvt. Ltd., offering practical aerospace and space technology education for school students, college students, working professionals and institutions in India.',
    email: site.email,
    telephone: site.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.slice(0, 2).join(' '),
      addressLocality: 'Chennai',
      addressRegion: 'Tamil Nadu',
      postalCode: '600100',
      addressCountry: 'IN',
    },
    hasMap: site.map,
    areaServed: 'IN',
    sameAs: [
      site.facebook,
      site.instagram,
      site.linkedin,
      site.twitter,
      site.youtube,
    ],
  };
}

export function courseJsonLd({
  name,
  description,
  slug,
  price,
  mode,
  duration,
}: {
  name: string;
  description: string;
  slug: string;
  price?: number;
  mode?: string;
  duration?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name,
    description,
    url: `${SITE_URL}/programs/${slug}`,
    provider: {
      '@type': 'EducationalOrganization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    ...(price && price > 0
      ? {
          offers: {
            '@type': 'Offer',
            category: 'Paid',
            price,
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
            url: `${SITE_URL}/programs/${slug}`,
          },
        }
      : {}),
    ...(mode || duration
      ? {
          hasCourseInstance: {
            '@type': 'CourseInstance',
            courseMode: mode ?? 'Online',
            ...(duration ? { courseWorkload: duration } : {}),
          },
        }
      : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}
