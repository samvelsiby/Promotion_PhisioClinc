import { teamMembers } from '@/app/team/teamData'
import { SITE_URL } from '@/lib/constants'

/**
 * Physiotherapists who can review patient information.
 *
 * A name appears as "Reviewed by" only when that person has read the page and
 * approved it, with the date they did. Never fill this in on their behalf:
 * an untrue review claim breaches the CPM advertising standards.
 */
export const REVIEWERS = {
  'lijo-paul': { name: 'Lijo Paul', credentials: 'Registered Physiotherapist, MPT, BPT' },
  'ben-bastin-jose': { name: 'Ben Bastin Jose', credentials: 'Registered Physiotherapist, BPT' },
} as const

export type ReviewerSlug = keyof typeof REVIEWERS

export interface ClinicalReview {
  reviewer: ReviewerSlug
  /** YYYY-MM-DD */
  date: string
}

/** Returns a review only when both the reviewer and a real, past date are recorded. */
export function toReview(reviewer?: string | null, date?: string | null): ClinicalReview | null {
  if (!reviewer || !date || !Object.prototype.hasOwnProperty.call(REVIEWERS, reviewer)) return null
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !(Date.parse(date) <= Date.now())) return null
  return { reviewer: reviewer as ReviewerSlug, date }
}

export function reviewerDetails(slug: ReviewerSlug) {
  const image = teamMembers.find((member) => member.slug === slug)?.imageSrc
  return { ...REVIEWERS[slug], image, href: `/team/${slug}` }
}

export function getReviewedPageSchema(path: string, review: ClinicalReview) {
  const { name, credentials } = REVIEWERS[review.reviewer]
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE_URL}${path}#webpage`,
    url: `${SITE_URL}${path}`,
    lastReviewed: review.date,
    reviewedBy: {
      '@type': 'Person',
      '@id': `${SITE_URL}/team/${review.reviewer}#person`,
      name,
      jobTitle: credentials,
      url: `${SITE_URL}/team/${review.reviewer}`,
    },
  }
}
