import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeroinedutech.in';
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/admin/', '/admin/login', '/payment-success', '/payment-failed'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
