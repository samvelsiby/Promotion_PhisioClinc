// Preview and local builds must never contribute to the production property.
export function isProductionAnalyticsHost(hostname: string): boolean {
  return hostname === 'promotionphysiotherapy.ca' || hostname === 'www.promotionphysiotherapy.ca'
}

export type ClinicEvent = 'booking_click' | 'phone_click' | 'generate_lead'

// Google Ads account 472-874-3127. The Google tag must be configured for this
// id (see GoogleAnalytics.tsx) or the conversion events below go nowhere.
export const GOOGLE_ADS_ID = 'AW-18511812804'

// Website actions that count as Google Ads conversions. Labels come from
// Google Ads > Goals > Conversions > (action) > See event snippet.
// Only the fixed label is sent: no form values, no patient details, and never
// enhanced-conversion data (email or phone hashes).
const ADS_CONVERSIONS: Partial<Record<ClinicEvent, string>> = {
  booking_click: `${GOOGLE_ADS_ID}/ZwnQCM3V_L4dEMSxj_tE`, // "Book appointment"
  generate_lead: `${GOOGLE_ADS_ID}/IRTUCPKL_L4dEMSxj_tE`, // "Submit lead form"
  phone_click: `${GOOGLE_ADS_ID}/BEo_CJ_6hb8dEMSxj_tE`, // "Website phone click"
}

// Google Consent Mode v2 state. Ad personalization stays denied in every state:
// the site never opts visitors into personalised ads, only into measurement.
export function consentState(granted: boolean) {
  const value = granted ? 'granted' : 'denied'
  return {
    analytics_storage: value,
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: 'denied',
  } as const
}

const LOCATION_PATTERN = /^[a-z0-9-]{1,40}$/

// Only event names and a fixed placement label are sent. Never pass form values or patient details.
// A link can name its placement with data-track-location="..." (used where the
// href cannot carry it, such as tel: links).
export function clinicLinkEvent(href: string, placement?: string): { event: ClinicEvent; location?: string } | null {
  const tagged = placement && LOCATION_PATTERN.test(placement) ? placement : undefined
  if (href.startsWith('tel:')) return { event: 'phone_click', location: tagged }
  try {
    const url = new URL(href, window.location.origin)
    if (url.origin === window.location.origin && url.pathname === '/book') {
      const src = url.searchParams.get('src') || undefined
      return { event: 'booking_click', location: src && LOCATION_PATTERN.test(src) ? src : tagged }
    }
    if (url.protocol === 'https:' && url.hostname === 'pmphysio.juvonno.com' && url.pathname === '/portal/publicbook.php') return { event: 'booking_click', location: tagged }
  } catch { /* Not a link we measure. */ }
  return null
}

function canSend(name: string, params: Record<string, string>) {
  if (typeof window === 'undefined') return false
  if (!isProductionAnalyticsHost(window.location.hostname)) {
    // Local and preview builds never send; log in development so events can be checked.
    if (process.env.NODE_ENV !== 'production') console.debug('[analytics]', name, params)
    return false
  }
  return typeof window.gtag === 'function'
}

export function recordClinicEvent(event: ClinicEvent, location?: string) {
  if (!canSend(event, location ? { link_location: location } : {})) return
  try {
    window.gtag!('event', event, {
      method: event === 'generate_lead' ? 'website_form' : 'website_link',
      ...(location ? { link_location: location } : {}),
    })
    const adsConversion = ADS_CONVERSIONS[event]
    if (adsConversion) window.gtag!('event', 'conversion', { send_to: adsConversion })
  } catch { /* Measurement must never prevent an enquiry or navigation. */ }
}

// Booking prompt (the "Book with us" card shown on every page). Each event goes
// through the same Google tag and Consent Mode as everything else: cookieless,
// anonymous pings until the visitor accepts optional cookies. Parameters are fixed
// labels chosen in code, never anything the visitor typed.
//   booking_prompt_view        card appeared        prompt_trigger: delay | scroll | return | reminder | test
//                              (return: bar on a later page; reminder: form re-opened after 5 min)
//   booking_prompt_expand      form opened from the bar by a tap
//   booking_prompt_form_start  first value typed or autofilled
//   booking_prompt_close       form shrunk to the bar   close_method: button | escape
//   booking_prompt_reviews_click   Google rating link opened
//   booking_prompt_privacy_click   "Privacy & cookies" link opened
//   booking_prompt_cookie_settings "Cookie settings" opened
//   booking_prompt_send_error  the request could not be sent (server or network)
// The request itself is counted as generate_lead, the online-booking link as
// booking_click and the phone button as phone_click, each with link_location
// "booking-prompt".
export type PromptEvent =
  | 'booking_prompt_view'
  | 'booking_prompt_expand'
  | 'booking_prompt_form_start'
  | 'booking_prompt_close'
  | 'booking_prompt_reviews_click'
  | 'booking_prompt_privacy_click'
  | 'booking_prompt_cookie_settings'
  | 'booking_prompt_send_error'

export function recordPromptEvent(event: PromptEvent, params: { prompt_trigger?: 'delay' | 'scroll' | 'return' | 'reminder' | 'test'; close_method?: 'button' | 'escape' } = {}) {
  const clean = Object.fromEntries(Object.entries(params).filter(([, value]) => value)) as Record<string, string>
  if (!canSend(event, clean)) return
  try {
    window.gtag!('event', event, clean)
  } catch { /* Measurement must never block the page. */ }
}
