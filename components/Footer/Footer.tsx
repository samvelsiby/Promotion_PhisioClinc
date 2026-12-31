'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Facebook, Instagram, MapPin, Plus } from 'lucide-react'
import { useCookieConsent } from '@/components/CookieConsent'
import { COMPANY_CONTACT, DIRECTIONS_URL, NAP_LINE, bookingHref } from '@/lib/constants'

const serviceLinks = [
  { label: 'Back pain & sciatica', href: '/services/back-pain-sciatica-relief' },
  { label: 'Sports injuries', href: '/services/sports-injuries' },
  { label: 'Work injuries & WCB', href: '/services/work-injuries' },
  { label: 'Car accident recovery & MPI', href: '/services/motor-vehicle-accident-recovery' },
  { label: 'Neck pain', href: '/services/neck-pain-relief' },
  { label: 'Shoulder pain', href: '/services/shoulder-pain-relief' },
  { label: 'Hip & knee pain', href: '/services/hip-knee-pain-relief' },
  { label: 'Chronic pain', href: '/services/chronic-pain-relief' },
  { label: 'Pre & post-surgical rehab', href: '/services/pre-post-surgical-conditions' },
  { label: 'All treatments', href: '/what-we-treat' },
]

const patientLinks = [
  { label: 'Your first visit', href: '/first-visit' },
  { label: 'About the clinic', href: '/about' },
  { label: 'St. Vital clinic', href: '/physiotherapy-st-vital-winnipeg' },
  { label: 'Meet our team', href: '/team' },
  { label: 'How we treat', href: '/how-we-treat' },
  { label: 'Insurance & direct billing', href: '/insurance' },
  { label: 'Recovery resources', href: '/blogs' },
  { label: 'Contact us', href: '/request-appointment' },
]

const hours = [
  ['Mon – Fri', '9:00 AM – 8:00 PM'],
  ['Saturday', '9:00 AM – 4:00 PM'],
  ['Sunday', '10:00 AM – 4:00 PM'],
]

const label = 'text-sm font-semibold text-gray-500'
const link = 'inline-flex min-h-8 items-center text-[0.95rem] leading-snug text-gray-700 transition-colors hover:text-[#c8101e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8101e]'
const mono = 'inline-flex min-h-8 items-center text-sm text-gray-500 transition-colors hover:text-[#c8101e]'

function LinkList({ items }: { items: { label: string; href: string }[] }) {
  return <ul className="space-y-0.5">{items.map((item) => <li key={item.href}><Link href={item.href} className={link}>{item.label}</Link></li>)}</ul>
}

function VisitBlock() {
  return (
    <div className="space-y-5 text-[0.95rem] leading-relaxed text-gray-700">
      <address className="not-italic">
        {COMPANY_CONTACT.ADDRESS.street}<br />
        Meadowood, St. Vital<br />
        {COMPANY_CONTACT.ADDRESS.city}, {COMPANY_CONTACT.ADDRESS.province} {COMPANY_CONTACT.ADDRESS.postalCode}
      </address>
      <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className={`${link} gap-1.5 underline decoration-gray-300 underline-offset-4`}>Get directions <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
      <dl className="space-y-1" aria-label="Clinic opening hours">
        {hours.map(([day, time]) => <div key={day} className="flex justify-between gap-4"><dt>{day}</dt><dd className="tabular-nums text-gray-500">{time}</dd></div>)}
      </dl>
    </div>
  )
}

const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(`${COMPANY_CONTACT.NAME}, ${NAP_LINE}`)}&z=15&output=embed`

/**
 * Google map of the clinic. It loads straight away for visitors who accepted
 * optional cookies; everyone else sees a placeholder and loads it with one tap,
 * because the embed connects to Google and can set cookies.
 */
function ClinicMap() {
  const { optionalAllowed } = useCookieConsent()
  const [requested, setRequested] = useState(false)
  const show = optionalAllowed || requested

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-900/10 bg-[#eef0ec] sm:relative sm:h-96">
      <div className="relative h-64 sm:absolute sm:inset-0 sm:h-auto">
      {show ? (
        <iframe src={MAP_SRC} title={`Map to ${COMPANY_CONTACT.NAME}, ${NAP_LINE}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[linear-gradient(90deg,rgba(255,255,255,.9)_2px,transparent_2px),linear-gradient(rgba(255,255,255,.9)_2px,transparent_2px)] bg-[size:72px_72px] p-6 text-center sm:justify-start sm:pt-14">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c8101e] text-white shadow-lg"><MapPin className="h-6 w-6" aria-hidden="true" /></span>
          <button type="button" onClick={() => setRequested(true)} className="min-h-11 rounded-xl border-[1.5px] border-gray-900 bg-white px-5 font-semibold text-gray-900 transition-colors hover:border-[#c8101e] hover:text-[#c8101e]">Show Google map</button>
          <p className="max-w-xs text-xs leading-relaxed text-gray-600">Loading the map connects to Google, which may set cookies and receive your IP address.</p>
        </div>
      )}
      </div>
      {/* Address card: below the map on phones, floating over it like the booking card on larger screens */}
      <div className="relative border-t border-gray-900/10 bg-white p-4 sm:absolute sm:bottom-3 sm:left-3 sm:w-80 sm:rounded-xl sm:border-0 sm:shadow-[0_8px_32px_rgba(0,0,0,0.18)]">
        <p className="font-semibold text-gray-900">{COMPANY_CONTACT.NAME}</p>
        <p className="mt-1 text-sm leading-relaxed text-gray-600">{COMPANY_CONTACT.ADDRESS.street}, {COMPANY_CONTACT.ADDRESS.city}<br />Free parking in front of the clinic</p>
        <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="mt-3 flex min-h-11 items-center justify-between rounded-lg bg-[#c8101e] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#a50d19]">
          Get directions <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}

const columns = [
  { title: 'Treatments', content: <LinkList items={serviceLinks} /> },
  { title: 'Your care', content: <LinkList items={patientLinks} /> },
  { title: 'Visit the clinic', content: <VisitBlock /> },
]

export default function Footer() {
  const pathname = usePathname()
  const { openSettings } = useCookieConsent()
  if (pathname?.startsWith('/studio')) return null

  return (
    <footer id="clinic-footer" className="scroll-mt-32 bg-white text-gray-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Next step */}
        <div className="flex flex-col gap-8 border-t border-gray-900/15 py-12 lg:flex-row lg:items-end lg:justify-between lg:py-16">
          <div>
            <p className="flex items-center gap-2.5 text-sm font-semibold text-[#c8101e]"><span className="h-0.5 w-6 rounded-full bg-[#c8101e]" aria-hidden="true" />Next step</p>
            <h2 className="mt-5 max-w-2xl text-[clamp(2rem,4vw,3.25rem)] font-[650] leading-[1.06] tracking-[-0.04em]">Book an assessment in St.&nbsp;Vital.</h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={bookingHref('footer')} data-rt-goal="book-footer" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-between gap-8 rounded-xl bg-[#c8101e] px-5 font-semibold text-white transition-colors hover:bg-[#a50d19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8101e]">
              Book online <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a href={`tel:${COMPANY_CONTACT.PHONE}`} className="inline-flex min-h-14 items-center justify-center rounded-xl border-[1.5px] border-gray-900 px-5 font-semibold tabular-nums transition-colors hover:border-[#c8101e] hover:text-[#c8101e]">
              Call {COMPANY_CONTACT.PHONE_DISPLAY}
            </a>
          </div>
        </div>

        {/* Wordmark */}
        <div className="border-t border-gray-900/15 py-10 lg:py-14">
          <Link href="/" aria-label="Pro-Motion Physiotherapy home" className="block">
            <Image src="/navbar/Navbar.svg" alt="" width={292} height={28} sizes="(min-width: 1280px) 1216px, 100vw" className="h-auto w-full" />
          </Link>
        </div>

        {/* Directory */}
        <div className="grid border-t border-gray-900/15 lg:grid-cols-12">
          <div className="border-b border-gray-900/15 py-10 lg:col-span-3 lg:border-b-0 lg:border-r lg:pr-10">
            <p className={label}>Contact</p>
            <a href={`tel:${COMPANY_CONTACT.PHONE}`} className="mt-6 block text-2xl font-[650] tracking-tight tabular-nums hover:text-[#c8101e]">{COMPANY_CONTACT.PHONE_DISPLAY}</a>
            <a href={`mailto:${COMPANY_CONTACT.EMAIL}`} className={`${link} mt-2 break-all`}>{COMPANY_CONTACT.EMAIL}</a>
            <p className="mt-1 text-[0.95rem] text-gray-500">Fax {COMPANY_CONTACT.FAX}</p>
            <div className="mt-8 flex items-center gap-5">
              <a href={COMPANY_CONTACT.SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Pro-Motion Physiotherapy on Instagram" className="inline-flex h-11 w-11 items-center justify-center text-gray-700 hover:text-[#c8101e]"><Instagram className="h-6 w-6" aria-hidden="true" /></a>
              <a href={COMPANY_CONTACT.SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Pro-Motion Physiotherapy on Facebook" className="inline-flex h-11 w-11 items-center justify-center text-gray-700 hover:text-[#c8101e]"><Facebook className="h-6 w-6" aria-hidden="true" /></a>
              <a href={COMPANY_CONTACT.REVIEWS_URL} target="_blank" rel="noopener noreferrer" className={`${mono} gap-1`}>Google reviews <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
            </div>
          </div>

          {/* Desktop columns */}
          <div className="hidden gap-10 py-10 lg:col-span-9 lg:grid lg:grid-cols-3 lg:pl-12">
            {columns.map((col) => (
              <nav key={col.title} aria-label={`Footer: ${col.title}`}>
                <p className="mb-5 text-base font-semibold text-gray-900">{col.title}</p>
                {col.content}
              </nav>
            ))}
          </div>

          {/* Mobile accordions */}
          <div className="lg:hidden">
            {columns.map((col) => (
              <details key={col.title} className="group border-b border-dashed border-gray-300">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between text-xl tracking-tight [&::-webkit-details-marker]:hidden">
                  {col.title}
                  <Plus className="h-6 w-6 transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
                </summary>
                <div className="pb-6">{col.content}</div>
              </details>
            ))}
          </div>
        </div>

        {/* Map */}
        <div className="grid gap-6 border-t border-gray-900/15 py-10 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-3 lg:pr-10">
            <p className={label}>Find us</p>
            <p className="mt-4 text-2xl font-[650] leading-tight tracking-tight">St. Anne’s Road, Meadowood, St.&nbsp;Vital</p>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-gray-600">Unit 4, with parking right outside. Open 7 days a week.</p>
          </div>
          <div className="lg:col-span-9 lg:pl-12"><ClinicMap /></div>
        </div>

        {/* Legal */}
        <div className="flex flex-col gap-2 border-t border-gray-900/15 pb-32 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 lg:pb-6">
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} {COMPANY_CONTACT.NAME}</p>
          <Link href="/privacy" className={mono}>Privacy &amp; cookies</Link>
          <button type="button" onClick={openSettings} className={mono}>Cookie settings</button>
          <a href="https://www.rtstics.com/" target="_blank" rel="noopener noreferrer" className={`${mono} sm:ml-auto`}>Website by RTSTICS</a>
        </div>
      </div>
    </footer>
  )
}
