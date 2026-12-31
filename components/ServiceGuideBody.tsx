import Link from 'next/link'
import { bookingHref } from '@/lib/constants'
import type { ServiceGuide } from '@/lib/serviceGuides'

// Guide copy marks links as [label](/path); "book:<placement>" is the tracked booking link.
export function GuideText({ text }: { text: string }) {
  return <>{text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
    if (!link) return part
    if (link[2].startsWith('book:')) {
      const placement = link[2].slice(5)
      return <a key={index} className="underline" href={bookingHref(placement)} data-rt-goal={`book-${placement}`}>{link[1]}</a>
    }
    if (link[2].startsWith('http')) return <a key={index} className="underline" href={link[2]} target="_blank" rel="noopener noreferrer">{link[1]}</a>
    return <Link key={index} className="underline" href={link[2]}>{link[1]}</Link>
  })}</>
}

function GuideList({ items }: { items: string[] }) {
  return <ul className="space-y-3">
    {items.map((item) => <li key={item} className="flex gap-3">
      <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#EC1C24]" />
      <span className="text-gray-700"><GuideText text={item} /></span>
    </li>)}
  </ul>
}

/** Sections, questions and visit details of a written guide, shared by service pages and the St. Vital page. */
export default function ServiceGuideBody({ guide }: { guide: ServiceGuide }) {
  return <>
    {guide.sections.map((section) => <section key={section.heading}>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.heading}</h2>
      {section.paragraphs?.map((text) => <p key={text} className="mb-4 text-gray-700 leading-relaxed"><GuideText text={text} /></p>)}
      {section.list && <GuideList items={section.list} />}
      {section.closing?.map((text) => <p key={text} className="mt-4 text-gray-700 leading-relaxed"><GuideText text={text} /></p>)}
    </section>)}
    <section id="faq">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Frequently asked questions</h2>
      <div className="space-y-6">
        {guide.faqs.map((faq) => <div key={faq.question}>
          <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
          <p className="mt-2 text-gray-700 leading-relaxed">{faq.answer}</p>
        </div>)}
      </div>
    </section>
    <section>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">{guide.visit.heading}</h2>
      {guide.visit.paragraphs.map((text) => <p key={text} className="mb-4 text-gray-700 leading-relaxed"><GuideText text={text} /></p>)}
      {!!guide.sources?.length && <p className="text-sm text-gray-600">Health information sources: {guide.sources.map((source, index) => <span key={source.url}>{index > 0 && '; '}<a className="underline" href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a></span>)}.</p>}
    </section>
  </>
}
