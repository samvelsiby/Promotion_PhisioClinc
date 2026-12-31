import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/constants'
import { fetchBlogSitemapEntries } from '@/lib/sanity'
import { getAllServiceSlugs } from '@/app/services/serviceData'
import { teamMembers } from '@/app/team/teamData'
import { isCleanSlug } from '@/lib/slug'
import pageDates from '@/lib/pageDates.json'

// Keep newly published CMS articles discoverable without a new deployment.
export const revalidate = 60

// Only final https://www addresses that answer 200 belong here. Left out on purpose:
// redirecting addresses (/services, /what-we-treat/all, /what-we-treat/<condition>), anything robots.txt
// blocks (/book, /book-online, /studio, /api) and browser files such as /manifest.json.
const STATIC_PATHS = ['/', '/about', '/how-we-treat', '/what-we-treat', '/first-visit', '/physiotherapy-st-vital-winnipeg', '/request-appointment', '/team', '/insurance', '/privacy', '/blogs']

// Real edit dates from git history; see scripts/update-page-dates.cjs.
const dates: Record<string, string | undefined> = pageDates

function entry(path: string, lastModified?: string): MetadataRoute.Sitemap[number] {
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`
  return lastModified && Number.isFinite(Date.parse(lastModified)) ? { url, lastModified } : { url }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = (await fetchBlogSitemapEntries()).filter((post) => isCleanSlug(post.slug))
  const newestPost = posts.map((post) => post.updatedAt).filter(Boolean).sort().pop()

  const entries = [
    ...STATIC_PATHS.map((path) => entry(path, path === '/blogs' ? newestPost ?? dates[path] : dates[path])),
    ...getAllServiceSlugs().map((slug) => entry(`/services/${slug}`, dates['/services/*'])),
    ...teamMembers.map((member) => entry(`/team/${member.slug}`, dates['/team/*'])),
    ...posts.map((post) => entry(`/blogs/${post.slug}`, post.updatedAt)),
  ]
  return Array.from(new Map(entries.map((item) => [item.url, item])).values())
}
