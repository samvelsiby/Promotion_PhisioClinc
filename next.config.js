/** @type {import('next').NextConfig} */
const legacyRedirects = require('./lib/legacyRedirects.json')

const ACL_ARTICLE = '/blogs/understanding-acl-injuries-recovery-timelines-and-the-path-to-ret1urn-to-play'

const nextConfig = {
  async redirects() {
    return [
      // Moved pages. statusCode 301 (not `permanent`, which sends 308) so each is one 301 hop.
      ...legacyRedirects.map((rule) => ({ ...rule, statusCode: 301 })),
      // The ACL article was first published as "A Devastating Blow to Canada's World Cup Dreams"
      // with the title itself as the address. Matches the raw, %20-encoded and hyphenated forms.
      { source: '/blogs/:slug(.*[Dd]evastating.{1,3}[Bb]low.*)', destination: ACL_ARTICLE, statusCode: 301 },
    ]
  },
  async headers() {
    return [
      // The web app manifest is a browser file, not a page for search results.
      { source: '/manifest.json', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
    ]
  },
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
}

module.exports = nextConfig
