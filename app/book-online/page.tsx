import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, CalendarCheck, Car, Clock, CreditCard, MapPin, Phone, Send, Star } from 'lucide-react'
import JsonLd from '@/components/JsonLd'
import { teamMembers } from '@/app/team/teamData'
import { COMPANY_CONTACT, DIRECTIONS_URL, GOOGLE_RATING, NAP_LINE, bookingHref } from '@/lib/constants'
import { pageMetadata } from '@/lib/metadata'
import { getBreadcrumbSchema } from '@/lib/schema'
import { testimonials } from '@/lib/testimonials'

export const metadata = pageMetadata(
  'Book Physiotherapy Online in Winnipeg | Pro-Motion',
  'Book a physiotherapy appointment online at Pro-Motion in St. Vital, Winnipeg. Pick a time that suits you, with no referral needed.',
  '/book-online',
  '/Hero/hero1-card.jpg',
)

// Same placement label pattern as every other booking button, so clicks from
// this page are counted separately from the hero and footer buttons.
const BOOKING_SRC = 'book-online'

const STEPS = [
  { icon: CalendarCheck, title: 'Choose a service and a time', text: 'The booking portal shows the times that are open. Pick the one that suits you.' },
  { icon: Send, title: 'Send your booking', text: 'Add your details in the portal and send the booking. No referral is needed.' },
  { icon: MapPin, title: 'Come in for your assessment', text: 'Bring your insurance or claim details if you have them.' },
]

const FACTS = [
  { icon: Clock, title: 'Open 7 days', text: 'Weekdays to 8:00 PM, Saturday to 4:00 PM, Sunday 10:00 AM to 4:00 PM' },
  { icon: CreditCard, title: 'Direct billing', text: 'With many plans, plus help with MPI and WCB claims' },
  { icon: Car, title: 'Free parking', text: 'Right in front of the clinic on St. Anne’s Road' },
]

const titleCase = (name: string) => name.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase())

function Stars({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <span className="flex gap-0.5 text-amber-400" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((star) => <Star key={star} className={`${className} fill-current`} />)}
    </span>
  )
}

function BookButton({ large = false }: { large?: boolean }) {
  return (
    <a
      href={bookingHref(BOOKING_SRC)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-2xl bg-[#c8101e] font-semibold text-white shadow-lg shadow-red-900/10 transition hover:bg-[#a80d19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8101e] ${large ? 'min-h-14 px-8 text-lg' : 'min-h-12 px-6 text-base'}`}
    >
      Choose a time online <ArrowUpRight size={large ? 20 : 18} aria-hidden="true" />
    </a>
  )
}

export default function BookOnlinePage() {
  // The two owners, shown the same way as on the homepage.
  const physiotherapists = teamMembers.filter((member) => member.id === 1 || member.id === 2)
  const ratingLabel = `Rated ${GOOGLE_RATING.value} out of 5 from ${GOOGLE_RATING.count} Google reviews. Read the reviews on Google.`

  return (
    <main className="min-h-screen bg-white pb-20 pt-6 sm:pt-10 lg:pt-12">
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Book online', path: '/book-online' }])} />

      {/* Hero: the booking button and the rating sit beside a clinic photo. */}
      <section aria-labelledby="book-heading" className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-16 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-[#c8101e]">Pro-Motion Physiotherapy · St. Vital, Winnipeg</p>
          <h1 id="book-heading" className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">Book your physiotherapy appointment online</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600">Pick a time that suits you and see the two physiotherapists who own and run the clinic. No referral needed.</p>

          <a
            href={COMPANY_CONTACT.REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ratingLabel}
            className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-gray-50 px-4 py-3 ring-1 ring-gray-200 transition hover:ring-gray-300"
          >
            <Stars />
            <span className="text-sm text-gray-700"><strong className="text-gray-900">{GOOGLE_RATING.value}</strong> from {GOOGLE_RATING.count} Google reviews</span>
          </a>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BookButton large />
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
        </div>

        <figure className="relative">
          <div className="overflow-hidden rounded-[2rem] bg-gray-100 shadow-xl shadow-gray-300/40 ring-1 ring-gray-200">
            <Image
              src="/Hero/hero1-card.jpg"
              alt="Physiotherapist guiding a patient through a balance exercise"
              width={1600}
              height={1066}
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[4/3] w-full object-cover lg:aspect-[5/6]"
            />
          </div>
          <figcaption className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-2xl bg-white/95 px-4 py-3 text-sm text-gray-700 shadow-lg backdrop-blur-sm sm:inset-x-6 sm:bottom-6">
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-[#c8101e]" aria-hidden="true" />{COMPANY_CONTACT.ADDRESS.street}, Meadowood</span>
            <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#c8101e] underline underline-offset-4">Get directions</a>
          </figcaption>
        </figure>
      </section>

      {/* Three practical facts in one row. */}
      <section aria-label="Clinic details" className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:mt-16 lg:px-8">
        <ul className="grid gap-4 rounded-3xl bg-gray-50 p-5 ring-1 ring-gray-200 sm:grid-cols-3 sm:p-6">
          {FACTS.map((fact) => (
            <li key={fact.title} className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-[#c8101e] shadow-sm ring-1 ring-gray-200">
                <fact.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <strong className="block text-gray-900">{fact.title}</strong>
                <span className="mt-0.5 block text-sm leading-relaxed text-gray-600">{fact.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* The owners, in the same card style as the homepage. */}
      <section aria-labelledby="book-physiotherapists-heading" className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:mt-24 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-red-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#e63939]">People behind your care</span>
            <h2 id="book-physiotherapists-heading" className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Your physiotherapists</h2>
            <p className="mt-3 text-lg leading-relaxed text-gray-600">Meet the owners of Pro-Motion Physiotherapy before you book.</p>
          </div>
          <Link href="/team" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-[#c8101e] underline-offset-4 hover:underline">Meet the whole team <ArrowUpRight size={19} aria-hidden="true" /></Link>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-2 lg:gap-8">
          {physiotherapists.map((member) => (
            <Link key={member.id} href={`/team/${member.slug}`} className="group flex items-center gap-5 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8101e] sm:gap-7 sm:p-7">
              <div className="relative aspect-[3/4] w-28 shrink-0 overflow-hidden rounded-2xl bg-gray-100 sm:w-40">
                <Image src={member.imageSrc} alt={titleCase(member.name)} fill sizes="(max-width: 639px) 112px, 160px" className="object-contain" />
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

      {/* The same Google reviews the homepage quotes. */}
      <section aria-labelledby="book-reviews-heading" className="mt-16 bg-gray-50 py-16 lg:mt-24 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#e63939] sm:text-sm">Patient reviews</p>
              <h2 id="book-reviews-heading" className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">What our patients say</h2>
            </div>
            <a href={COMPANY_CONTACT.REVIEWS_URL} target="_blank" rel="noopener noreferrer" aria-label={ratingLabel} className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-gray-200 transition hover:ring-gray-300">
              <Stars />
              <span className="text-sm text-gray-700"><strong className="text-gray-900">{GOOGLE_RATING.value}</strong> from {GOOGLE_RATING.count} Google reviews</span>
            </a>
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {testimonials.slice(0, 3).map((item) => (
              <figure key={item.name} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-4 flex gap-1 text-[#a96600]" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: item.rating }, (_, index) => <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />)}
                </div>
                <blockquote className="flex-1 text-base leading-relaxed text-gray-700">“{item.quote}”</blockquote>
                <figcaption className="mt-6 border-t border-gray-100 pt-4"><span className="block font-semibold text-gray-900">{item.name}</span><span className="text-sm text-gray-500">{item.title}</span></figcaption>
              </figure>
            ))}
          </div>
          <a href={COMPANY_CONTACT.REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center gap-2 font-semibold text-[#c8101e] underline underline-offset-4">Read more patient reviews on Google <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
        </div>
      </section>

      {/* Steps, then a closing band with the booking button again. */}
      <section aria-labelledby="book-steps-heading" className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:mt-24 lg:px-8">
        <h2 id="book-steps-heading" className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">How online booking works</h2>
        <ol className="mt-8 grid gap-5 lg:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#c8101e]">
                <step.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="mt-5 text-lg font-semibold text-gray-900">{index + 1}. {step.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col items-start gap-6 rounded-3xl bg-gray-900 p-8 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Ready to pick a time?</h2>
            <p className="mt-3 text-base leading-relaxed text-gray-300">{NAP_LINE}. First time here? <Link href="/first-visit" className="font-semibold text-white underline underline-offset-4">See what to bring to your first visit</Link>.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <BookButton large />
            <a href={`tel:${COMPANY_CONTACT.PHONE}`} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-white/30 px-6 text-base font-semibold text-white transition hover:border-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              <Phone size={18} aria-hidden="true" /> Call {COMPANY_CONTACT.PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
