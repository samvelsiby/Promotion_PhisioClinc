'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CalendarDays, ChevronDown, ChevronUp, Lock, Phone, Star, X } from 'lucide-react'
import AppointmentRequestForm from './AppointmentRequestForm'
import { useCookieConsent } from './CookieConsent'
import { recordPromptEvent } from '@/lib/analyticsEvents'
import { COMPANY_CONTACT, GOOGLE_RATING, bookingHref } from '@/lib/constants'

// "Book with us" card, mounted once in the root layout so it reaches every page
// an advertisement can land on.
//
// Timing is the owner's choice (2026-12-09): it appears soon after landing, once the
// visitor has had a glimpse of the page (DELAY_MS, or sooner at SCROLL_SHARE), and
// never while the cookie banner is open. It opens with the two-field form showing: a corner card on larger
// screens, a short bottom sheet on phones (kept to under half the screen, with no
// auto-focus so the keyboard never pops up unasked). Minimise shrinks it to a slim
// bar, and later pages in the same visit show only that bar.
//
// College of Physiotherapists of Manitoba advertising rules apply to this copy:
// no offers, no superlatives, and the rating must match Google (GOOGLE_RATING).

const STORAGE_KEY = 'promotion-booking-prompt-v1'
const SESSION_KEY = 'promotion-booking-prompt-shown'
// Google discourages phone pop-ups that cover content right after arriving from search;
// if Ads landing-page experience drops, raise this first.
const DELAY_MS = 2500
const SCROLL_SHARE = 0.3
const HIDE_AFTER_CLOSE_DAYS = 7
const HIDE_AFTER_REQUEST_DAYS = 30
const DAY = 24 * 60 * 60 * 1000

// Pages that already lead with a booking form or are not for patients.
const EXCLUDED = ['/request-appointment', '/book-online', '/book', '/privacy', '/careers', '/studio']

type Trigger = 'delay' | 'scroll' | 'return' | 'test'

// Opening any page with ?booking-card=show forgets an earlier close on this device
// and shows the card at once. For the clinic and Rtstics to check it on their own
// phones; counted in GA with prompt_trigger "test" so it can be filtered out.
const TEST_PARAM = 'booking-card'

function hiddenUntil(): number {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    return value && typeof value.until === 'number' ? value.until : 0
  } catch { return 0 }
}

function hideFor(days: number) {
  // A remembered UI preference only: no identifier, never sent anywhere.
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ until: Date.now() + days * DAY })) } catch { /* Storage blocked: the card simply returns next visit. */ }
}

export default function BookingPrompt() {
  const pathname = usePathname() || '/'
  const { bannerVisible, openSettings } = useCookieConsent()
  const [visible, setVisible] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [sent, setSent] = useState(false)
  const [pendingTrigger, setPendingTrigger] = useState<Trigger | null>(null)
  const [dismissed, setDismissed] = useState(false)
  const root = useRef<HTMLElement>(null)
  const excluded = EXCLUDED.some((path) => pathname === path || pathname.startsWith(`${path}/`))

  // Decide when the card is due. It only arms once per page load.
  useEffect(() => {
    if (excluded || visible || pendingTrigger || dismissed) return
    const url = new URL(window.location.href)
    if (url.searchParams.get(TEST_PARAM) === 'show') {
      try { localStorage.removeItem(STORAGE_KEY); sessionStorage.removeItem(SESSION_KEY) } catch { /* ignore */ }
      url.searchParams.delete(TEST_PARAM)
      window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash)
      setPendingTrigger('test')
      return
    }
    if (hiddenUntil() > Date.now()) return

    let returning = false
    try { returning = sessionStorage.getItem(SESSION_KEY) === '1' } catch { /* ignore */ }
    if (returning) {
      const timer = window.setTimeout(() => setPendingTrigger('return'), 1500)
      return () => window.clearTimeout(timer)
    }

    const timer = window.setTimeout(() => setPendingTrigger((t) => t || 'delay'), DELAY_MS)
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      if (scrollable > 0 && window.scrollY / scrollable >= SCROLL_SHARE) setPendingTrigger((t) => t || 'scroll')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [excluded, visible, pendingTrigger, dismissed])

  // Show it once it is due and the cookie banner is out of the way.
  useEffect(() => {
    if (!pendingTrigger || visible || bannerVisible || excluded || dismissed) return
    // Opens with the form showing. A visitor who already saw it this visit gets the
    // slim bar instead, so it does not pop open again on every page.
    setExpanded(pendingTrigger !== 'return')
    setVisible(true)
    try { sessionStorage.setItem(SESSION_KEY, '1') } catch { /* ignore */ }
    recordPromptEvent('booking_prompt_view', { prompt_trigger: pendingTrigger })
  }, [pendingTrigger, visible, bannerVisible, excluded, dismissed])

  const close = useCallback((method: 'button' | 'escape') => {
    hideFor(sent ? HIDE_AFTER_REQUEST_DAYS : HIDE_AFTER_CLOSE_DAYS)
    if (!sent) recordPromptEvent('booking_prompt_close', { close_method: method })
    setDismissed(true)
    setVisible(false)
  }, [sent])

  useEffect(() => {
    if (!visible) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && root.current?.contains(document.activeElement)) close('escape')
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [visible, close])

  function expand() {
    setExpanded(true)
    recordPromptEvent('booking_prompt_expand')
    window.setTimeout(() => root.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus(), 50)
  }

  if (!visible || excluded || bannerVisible) return null

  const ratingLabel = `Rated ${GOOGLE_RATING.value} out of 5 from ${GOOGLE_RATING.count} Google reviews`

  const portraits = (
    <span className="flex shrink-0" aria-hidden="true">
      <Image src="/team/ben-studio.png" alt="" width={40} height={48} className="h-12 w-10 rounded-lg border-2 border-white bg-gray-100 object-cover object-top" />
      <Image src="/team/lijo-studio.png" alt="" width={40} height={48} className="-ml-2.5 h-12 w-10 rounded-lg border-2 border-white bg-gray-100 object-cover object-top" />
    </span>
  )

  const rating = (
    <a href={COMPANY_CONTACT.REVIEWS_URL} target="_blank" rel="noopener noreferrer" onClick={() => recordPromptEvent('booking_prompt_reviews_click')} aria-label={`${ratingLabel}. Read the reviews on Google.`} className="mt-0.5 inline-flex items-center gap-1.5 whitespace-nowrap text-xs text-gray-600 hover:text-gray-900">
      <span className="flex text-amber-400" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((star) => <Star key={star} className="h-3.5 w-3.5 fill-current" />)}
      </span>
      <span><strong className="text-gray-900">{GOOGLE_RATING.value}</strong> · {GOOGLE_RATING.count} Google reviews</span>
    </a>
  )

  const iconButton = 'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c8101e]'

  return (
    <aside
      ref={root}
      aria-label="Book an appointment"
      // Above the clinic chat launcher (z 2147483000), below the cookie banner (max).
      // Collapsed on a phone it sits beside the chat launcher (60px at 24px from the
      // bottom-right corner) rather than under it.
      className={`fixed z-[2147483600] animate-in fade-in slide-in-from-bottom-4 duration-300 motion-reduce:animate-none sm:inset-x-auto sm:bottom-6 sm:left-6 sm:right-auto sm:w-[372px] ${expanded ? 'inset-x-0 bottom-0' : 'bottom-6 left-3 right-[96px]'}`}
    >
      <div className={`max-h-[85dvh] overflow-y-auto border border-gray-200 bg-white text-gray-900 sm:rounded-2xl sm:shadow-[0_12px_48px_rgba(0,0,0,0.18)] ${expanded ? 'rounded-t-2xl shadow-[0_-8px_40px_rgba(0,0,0,0.16)]' : 'rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.18)]'}`}>
        {!expanded ? (
          // Collapsed: one slim row. On phones the whole row opens the form.
          <div className="flex items-center gap-1 py-1.5 pl-2 pr-1 sm:gap-3 sm:px-4 sm:py-3">
            <button type="button" onClick={expand} className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl p-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c8101e] sm:pointer-events-none sm:p-0">
              {portraits}
              <span className="min-w-0">
                <span className="flex items-center gap-1 text-sm font-bold leading-tight">Book with us <ChevronUp className="h-4 w-4 text-[#c8101e] sm:hidden" aria-hidden="true" /></span>
                <span className="mt-0.5 flex items-center gap-1 whitespace-nowrap text-xs text-gray-600">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                  <span><strong className="text-gray-900">{GOOGLE_RATING.value}</strong> · {GOOGLE_RATING.count} Google reviews</span>
                </span>
                <span className="sr-only">. {ratingLabel}. Request a call back.</span>
              </span>
            </button>
            <button type="button" onClick={expand} className="hidden min-h-10 shrink-0 rounded-full bg-[#c8101e] px-4 text-sm font-semibold text-white hover:bg-[#a50d19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8101e] sm:block">
              Request a call
            </button>
            <button type="button" onClick={() => close('button')} aria-label="Close" className={iconButton}>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-5 sm:pb-5">
            <div className="flex items-start gap-3">
              {portraits}
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-bold leading-tight tracking-tight">Book with us</h2>
                {rating}
              </div>
              <button type="button" onClick={() => { setExpanded(false); recordPromptEvent('booking_prompt_minimise') }} aria-label="Minimise" className={iconButton}>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => close('button')} aria-label="Close" className={`${iconButton} -mr-1.5`}>
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {!sent && (
              <p className="mt-2 text-sm leading-snug text-gray-600 sm:mt-3 sm:leading-relaxed">
                <span className="sm:hidden">See Ben or Lijo, our physiotherapists. Leave your number and we will call you back.</span>
                <span className="hidden sm:inline">See Ben or Lijo, our registered physiotherapists. Leave your name and number and reception will call you back to find a time.</span>
              </p>
            )}

            <div className="mt-3 sm:mt-4">
              <AppointmentRequestForm
                variant="compact"
                source="booking-prompt"
                onStart={() => recordPromptEvent('booking_prompt_form_start')}
                onSent={() => { setSent(true); hideFor(HIDE_AFTER_REQUEST_DAYS) }}
                onError={() => recordPromptEvent('booking_prompt_send_error')}
              />
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2 text-sm sm:mt-3">
              <a href={bookingHref('booking-prompt')} target="_blank" rel="noopener noreferrer" className="flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-gray-300 font-semibold text-gray-900 hover:border-[#c8101e]">
                <CalendarDays className="h-4 w-4 text-[#c8101e]" aria-hidden="true" /> Book online
              </a>
              <a href={`tel:${COMPANY_CONTACT.PHONE}`} data-track-location="booking-prompt" className="flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-gray-300 font-semibold text-gray-900 hover:border-[#c8101e]">
                <Phone className="h-4 w-4 text-[#c8101e]" aria-hidden="true" /> {COMPANY_CONTACT.PHONE_DISPLAY}
              </a>
            </div>

            <p className="mt-3 flex items-start gap-2 border-t border-gray-100 pt-2.5 text-[11px] leading-snug text-gray-500 sm:mt-4 sm:pt-3 sm:leading-relaxed">
              <Lock className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
              <span>
                Your details go only to our reception team, to arrange your visit. Please leave out medical details. Optional cookies stay off unless you accept them.{' '}
                <Link href="/privacy" onClick={() => recordPromptEvent('booking_prompt_privacy_click')} className="underline underline-offset-2 hover:text-gray-900">Privacy &amp; cookies</Link>
                {' · '}
                <button type="button" onClick={() => { recordPromptEvent('booking_prompt_cookie_settings'); openSettings() }} className="underline underline-offset-2 hover:text-gray-900">Cookie settings</button>
              </span>
            </p>
          </div>
        )}
      </div>
    </aside>
  )
}
