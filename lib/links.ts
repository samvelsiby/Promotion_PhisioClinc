import legacyRedirects from '@/lib/legacyRedirects.json'

/**
 * Internal links must reach the page as root-relative paths. Editors sometimes
 * paste a full address with a missing slash ("https:/www…"), no protocol
 * ("www.promotionphysiotherapy.ca/…") or no leading slash ("blogs/…"). A browser
 * resolves those against the current article and produces nested junk URLs, so
 * every link from the CMS is normalised here before it is rendered.
 */
const OWN_HOST = /^\/*(?:https?:\/*)?(?:www\.)?promotionphysiotherapy\.ca(?=$|[/?#])/i
const TOP_LEVEL_ROUTES = new Set([
  'about', 'blogs', 'book', 'book-online', 'first-visit', 'physiotherapy-st-vital-winnipeg', 'how-we-treat', 'insurance',
  'privacy', 'request-appointment', 'services', 'team', 'what-we-treat',
])
const MOVED = new Map(legacyRedirects.map((rule) => [rule.source, rule.destination]))

export interface NormalizedLink {
  href: string
  internal: boolean
}

function internalPath(value: string): string {
  const match = /^([^?#]*)(.*)$/.exec(value) as RegExpExecArray
  let path = `/${match[1]}`.replace(/\/{2,}/g, '/')
  if (path.length > 1) path = path.replace(/\/+$/, '')
  // Point straight at the final address so internal links never pass through a redirect.
  return `${MOVED.get(path) ?? path}${match[2]}`
}

export function normalizeHref(raw: string | null | undefined): NormalizedLink | null {
  const value = (raw ?? '').trim()
  if (!value) return null
  if (value.startsWith('#') || value.startsWith('?')) return { href: value, internal: true }

  const ownHost = OWN_HOST.exec(value)
  if (ownHost) return { href: internalPath(value.slice(ownHost[0].length)), internal: true }

  if (/^(?:mailto|tel|sms):/i.test(value)) return { href: value, internal: false }
  if (/^https?:/i.test(value)) return { href: value.replace(/^(https?:)\/*/i, '$1//'), internal: false }
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return { href: value, internal: false }
  if (value.startsWith('//')) return { href: `https:${value}`, internal: false }
  if (value.startsWith('/')) return { href: internalPath(value), internal: true }
  if (/^www\./i.test(value)) return { href: `https://${value}`, internal: false }

  // No protocol and no leading slash: a site path, or a bare article slug.
  const relative = value.replace(/^(?:\.{1,2}\/)+/, '')
  const firstSegment = relative.split(/[/?#]/)[0].toLowerCase()
  return { href: internalPath(TOP_LEVEL_ROUTES.has(firstSegment) ? relative : `blogs/${relative}`), internal: true }
}
