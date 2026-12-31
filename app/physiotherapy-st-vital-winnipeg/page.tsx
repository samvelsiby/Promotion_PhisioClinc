import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import ReviewedBy from '@/components/ReviewedBy'
import ServiceGuideBody from '@/components/ServiceGuideBody'
import { COMPANY_CONTACT, DIRECTIONS_URL, bookingHref } from '@/lib/constants'
import { pageMetadata } from '@/lib/metadata'
import { ST_VITAL_PATH, stVitalGuide as guide } from '@/lib/painGuides'
import { getBreadcrumbSchema, getFaqPageSchema } from '@/lib/schema'

export const metadata = pageMetadata(guide.seoTitle, guide.seoDescription, ST_VITAL_PATH)

export default function StVitalClinicPage() {
  return <main className="min-h-screen bg-white py-24 sm:py-28">
    <JsonLd data={getBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'St. Vital clinic', path: ST_VITAL_PATH }])} />
    <JsonLd data={getFaqPageSchema(guide.faqs, ST_VITAL_PATH)} />
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm"><Link href="/" className="underline">Home</Link> / St. Vital clinic</nav>
      <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">{guide.h1}</h1>
      <p className="mt-6 text-lg leading-relaxed text-gray-600">{guide.summary}</p>
      <ReviewedBy review={guide.review} path={ST_VITAL_PATH} />
      <div className="my-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <a href={bookingHref('st-vital')} data-rt-goal="book-st-vital" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-[#c8101e] px-6 py-3 font-semibold text-white">Book an assessment</a>
        <a href={`tel:${COMPANY_CONTACT.PHONE}`} className="inline-flex min-h-12 items-center font-semibold underline">Call {COMPANY_CONTACT.PHONE_DISPLAY}</a>
        <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center font-semibold underline">Get directions</a>
      </div>
      <div className="space-y-10"><ServiceGuideBody guide={guide} /></div>
    </div>
  </main>
}
