import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, CalendarCheck, Clock, MapPin, Phone, Send, Star } from 'lucide-react'
import JsonLd from '@/components/JsonLd'
import { teamMembers } from '@/app/team/teamData'
import { COMPANY_CONTACT, DIRECTIONS_URL, GOOGLE_RATING, NAP_LINE, bookingHref } from '@/lib/constants'
import { pageMetadata } from '@/lib/metadata'
import { getBreadcrumbSchema } from '@/lib/schema'

export const metadata = pageMetadata(
  'Book Physiotherapy Online in Winnipeg | Pro-Motion',
  'Book a physiotherapy appointment online at Pro-Motion in St. Vital, Winnipeg. Pick a time that suits you, with no referral needed.',
  '/book-online',
)

// Same placement label pattern as every other booking button, so clicks from
// this page are counted separately from the hero and footer buttons.
const BOOKING_SRC = 'book-online'

const STEPS = [
  { icon: CalendarCheck, title: 'Choose a service and a time', text: 'The booking portal shows the times that are open. Pick the one that suits you.' },
  { icon: Send, title: 'Send your booking', text: 'Add your details in the portal and send the booking. No referral is needed.' },
  { icon: MapPin, title: 'Come in for your assessment', text: 'Free parking out front. Bring your insurance or claim details if you have them.' },
]

const titleCase = (name: string) => name.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase())

export default function BookOnlinePage() {
  // The two owners, shown the same way as on the homepage.
  const physiotherapists = teamMembers.filter((member) => member.id === 1 || member.id === 2)

  return (
    <main className="min-h-screen bg-gray-50 pb-20 pt-28 sm:pt-32">
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Book online', path: '/book-online' }])} />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <section aria-labelledby="book-heading" className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xl shadow-gray-200/60 sm:p-10">
          <p className="text-sm font-semibold text-[#c8101e]">Pro-Motion Physiotherapy · St. Vital, Winnipeg</p>
          <h1 id="book-heading" className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">Book your physiotherapy appointment online</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">Pick a time that suits you. No referral needed.</p>

          <a
            href={COMPANY_CONTACT.REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Rated ${GOOGLE_RATING.value} out of 5 from ${GOOGLE_RATING.count} Google reviews. Read the reviews on Google.`}
            className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-gray-50 px-4 py-3 ring-1 ring-gray-200 transition hover:ring-gray-300"
          >
            <span className="flex gap-0.5 text-amber-400" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((star) => <Star key={star} className="h-5 w-5 fill-current" />)}
            </span>
            <span className="text-sm text-gray-700"><strong className="text-gray-900">{GOOGLE_RATING.value}</strong> from {GOOGLE_RATING.count} Google reviews</span>
          </a>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={bookingHref(BOOKING_SRC)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-[#c8101e] px-8 text-lg font-semibold text-white shadow-sm transition hover:bg-[#a80d19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8101e]"
            >
              Choose a time online <ArrowUpRight size={20} aria-hidden="true" />
            </a>
            <a
              href={`tel:${COMPANY_CONTACT.PHONE}`}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-gray-300 bg-white px-6 text-base font-semibold text-gray-900 transition hover:border-gray-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8101e]"
            >
              <Phone size={18} aria-hidden="true" /> Call {COMPANY_CONTACT.PHONE_DISPLAY}
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-600">
            The button opens our booking portal in a new tab. Would you rather we call you? <Link href="/request-appointment" className="font-semibold text-[#c8101e] underline underline-offset-4">Request an appointment</Link>.
          </p>
        </section>

        <section aria-labelledby="book-physiotherapists-heading" className="mt-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-block rounded-full bg-red-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#e63939]">People behind your care</span>
              <h2 id="book-physiotherapists-heading" className="mt-4 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Your physiotherapists</h2>
            </div>
            <Link href="/team" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-[#c8101e] underline-offset-4 hover:underline">Meet the whole team <ArrowUpRight size={19} aria-hidden="true" /></Link>
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-2 lg:gap-8">
            {physiotherapists.map((member) => (
              <Link key={member.id} href={`/team/${member.slug}`} className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8101e] sm:gap-6 sm:p-6">
                <div className="relative aspect-[3/4] w-24 shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:w-32">
                  <Image src={member.imageSrc} alt={titleCase(member.name)} fill sizes="(max-width: 639px) 96px, 128px" className="object-contain" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl font-bold leading-tight text-gray-900 group-hover:text-[#c8101e] sm:text-2xl">{titleCase(member.name)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">{member.role}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#c8101e]">Read profile <ArrowUpRight size={17} aria-hidden="true" /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <section aria-labelledby="book-steps-heading">
            <h2 id="book-steps-heading" className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">How online booking works</h2>
            <ol className="mt-6 space-y-6">
              {STEPS.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-[#c8101e] shadow-sm ring-1 ring-gray-200">
                    <step.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">{index + 1}. {step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="book-visit-heading">
            <h2 id="book-visit-heading" className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">Before you come in</h2>
            <ul className="mt-6 space-y-3 text-sm text-gray-700">
              <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#c8101e]" aria-hidden="true" /><span>Open 7 days: weekdays to 8:00 PM, Saturday to 4:00 PM, Sunday 10:00 AM to 4:00 PM</span></li>
              <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c8101e]" aria-hidden="true" /><span>{NAP_LINE}. <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#c8101e] underline underline-offset-4">Get directions</a></span></li>
              <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#c8101e]" aria-hidden="true" /><span>Direct billing with many plans, and help with MPI and WCB claims. <Link href="/insurance" className="underline">Insurance details</Link></span></li>
            </ul>
            <p className="mt-6 text-sm text-gray-600">First time here? <Link href="/first-visit" className="font-semibold underline">See what to bring to your first visit</Link>.</p>
            <a
              href={bookingHref(BOOKING_SRC)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#c8101e] px-6 text-base font-semibold text-white shadow-sm transition hover:bg-[#a80d19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8101e]"
            >
              Choose a time online <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </section>
        </div>
      </div>
    </main>
  )
}
