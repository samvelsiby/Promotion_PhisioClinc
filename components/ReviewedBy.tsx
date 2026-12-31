import Image from 'next/image'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import { getReviewedPageSchema, reviewerDetails, type ClinicalReview } from '@/lib/reviewers'

/** "Reviewed by" line with its markup. Renders nothing until a physiotherapist's review is recorded. */
export default function ReviewedBy({ review, path }: { review?: ClinicalReview | null; path: string }) {
  if (!review) return null
  const { name, credentials, image, href } = reviewerDetails(review.reviewer)
  const date = new Date(review.date).toLocaleDateString('en-CA', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' })
  return (
    <div className="mt-5 flex items-center gap-3">
      <JsonLd data={getReviewedPageSchema(path, review)} />
      {image && <Image src={image} alt="" width={44} height={44} className="h-11 w-11 rounded-full bg-gray-200 object-cover object-top" />}
      <p className="text-sm leading-snug text-gray-600">
        Reviewed by <Link href={href} className="font-semibold text-gray-900 underline underline-offset-4">{name}</Link>, {credentials}
        <br />
        <time dateTime={review.date}>{date}</time>
      </p>
    </div>
  )
}
