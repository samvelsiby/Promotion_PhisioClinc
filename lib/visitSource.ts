// How the visitor reached the site, for the appointment-request email only.
//
// Read once, on the first page of a visit, from the landing URL and referrer, and
// kept in session storage (deleted when the tab closes). Only a short label is
// kept, such as "Google Ads · ProMotion | Search": never the click ID itself,
// never the full referrer URL. It is sent to the clinic with a request, so
// reception can tell which enquiries the advertising brought in; it is never
// sent to Google, Meta or any analytics tool.

const KEY = 'promotion-visit-source-v1'

const clean = (value: string | null, max = 60) =>
  (value || '').replace(/[^\w\s|.\-+]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max)

const SEARCH_ENGINES = ['google.', 'bing.', 'duckduckgo.', 'yahoo.', 'ecosia.', 'search.brave.']
const SOCIAL = ['facebook.', 'instagram.', 'fb.', 't.co', 'x.com', 'tiktok.', 'linkedin.', 'reddit.']

export function describeVisitSource(href: string, referrer: string): string {
  const url = new URL(href)
  const q = url.searchParams
  const campaign = clean(q.get('utm_campaign'))
  const withCampaign = (label: string) => (campaign ? `${label} · ${campaign}` : label)

  if (q.has('gclid') || q.has('gbraid') || q.has('wbraid')) return withCampaign('Google Ads')
  if (q.has('fbclid') && /paid|cpc|ad/i.test(q.get('utm_medium') || '')) return withCampaign('Meta Ads')
  if (q.has('msclkid')) return withCampaign('Microsoft Ads')

  const source = clean(q.get('utm_source'), 40)
  if (source) {
    const medium = clean(q.get('utm_medium'), 30)
    return withCampaign(medium ? `${source} / ${medium}` : source)
  }

  let host = ''
  try { host = referrer ? new URL(referrer).hostname.replace(/^www\./, '') : '' } catch { /* bad referrer */ }
  if (!host || host === url.hostname.replace(/^www\./, '')) return 'Direct (typed, bookmark or app)'
  if (SEARCH_ENGINES.some((s) => host.includes(s))) return `Search (${host}, not an ad)`
  if (q.has('fbclid') || SOCIAL.some((s) => host === s.replace(/\.$/, '') || host.includes(s))) return `Social (${host})`
  return `Link from ${host}`
}

/** Call on every page load; only the first page of a visit is recorded. */
export function captureVisitSource() {
  try {
    if (sessionStorage.getItem(KEY)) return
    sessionStorage.setItem(KEY, describeVisitSource(window.location.href, document.referrer))
  } catch { /* Storage blocked: the email will say "Unknown". */ }
}

export function readVisitSource(): string {
  try { return sessionStorage.getItem(KEY) || '' } catch { return '' }
}
