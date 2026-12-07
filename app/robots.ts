import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/constants'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // /_next/ stays crawlable: Google needs the CSS and JavaScript to render pages.
      // "/book" is a prefix rule, so it covers both the /book booking redirect and /book-online.
      disallow: ['/api/', '/studio/', '/book'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
