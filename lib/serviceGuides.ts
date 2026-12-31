import type { ClinicalReview } from '@/lib/reviewers'

/**
 * Full patient-facing copy for service pages that were too thin to be indexed.
 * When a service has a guide, the service page shows these sections in place of
 * the short generic lists, plus a page-specific title, description and FAQ markup.
 *
 * Copy rules (College of Physiotherapists of Manitoba advertising standards):
 * describe the appointment, never promise an outcome, no superlatives, no offers.
 *
 * Paragraph text may contain links written as [label](/path).
 */
export interface ServiceGuideSection {
  heading: string
  paragraphs?: string[]
  list?: string[]
  /** Shown after the list. */
  closing?: string[]
}

export interface ServiceGuide {
  seoTitle: string
  seoDescription: string
  h1: string
  /** One-sentence summary under the heading; also used in the Service schema. */
  summary: string
  sections: ServiceGuideSection[]
  faqs: { question: string; answer: string }[]
  /** Closing section: location, booking and related pages. */
  visit: { heading: string; paragraphs: string[] }
  /** Health information the copy was checked against. */
  sources?: { label: string; url: string }[]
  /** Set only after this physiotherapist has read and approved the page. */
  review?: ClinicalReview
}

export const serviceGuides: Record<string, ServiceGuide> = {
  'arthritis-pain-relief': {
    seoTitle: 'Joint & Arthritis Physiotherapy in Winnipeg | Pro-Motion',
    seoDescription:
      'Arthritis physiotherapy in St. Vital, Winnipeg. Discuss joint pain, stiffness, exercise and daily activity goals at Pro-Motion. Book an assessment.',
    h1: 'Arthritis Physiotherapy in Winnipeg',
    summary:
      'Physiotherapy assessment and care for people living with osteoarthritis or inflammatory arthritis, at our St. Vital clinic on St. Anne’s Road.',
    sections: [
      {
        heading: 'Who arthritis physiotherapy is for',
        paragraphs: [
          'This service is for adults whose joint pain or stiffness is making everyday activity harder: climbing stairs, opening jars, getting up from a chair, walking the dog, or keeping up with work and hobbies. You may already have a diagnosis of osteoarthritis or an inflammatory arthritis, or you may have a sore, stiff joint and want to know what you can safely do.',
          'You do not need a referral to book. Some benefits plans ask for one before they reimburse, so check your plan first.',
        ],
      },
      {
        heading: 'Conditions we see',
        list: [
          'Osteoarthritis of the knee, hip, hand, shoulder or spine',
          'Rheumatoid arthritis and psoriatic arthritis, alongside care from your physician or rheumatologist',
          'Joint stiffness and reduced movement after a flare-up',
          'Loss of strength or confidence with walking, stairs or balance',
          'Preparing for, or recovering from, joint replacement surgery',
        ],
        closing: [
          'Physiotherapy does not replace medical care for inflammatory arthritis. If a joint suddenly becomes hot, swollen and very painful, or you feel unwell with a fever, contact a doctor or urgent care promptly instead of waiting for a routine appointment.',
        ],
      },
      {
        heading: 'What treatment involves',
        paragraphs: [
          'Care starts from what your assessment shows and the activities you want to get back to. Depending on your needs, a plan may include:',
        ],
        list: [
          'Exercise to build strength around the joint and keep it moving, adjusted to what you can tolerate',
          'Education on pacing activity, managing flare-ups and protecting joints during daily tasks',
          'Hands-on treatment where it is appropriate for your joint',
          'Advice on walking aids, braces or footwear, if these may help',
          'A home program you can continue between visits',
        ],
        closing: [
          'Your physiotherapist explains the options and agrees the plan with you. The number of visits depends on your assessment, your goals and how you respond; there is no standard package. Read more about [how we treat](/how-we-treat).',
        ],
      },
      {
        heading: 'Your first visit',
        paragraphs: [
          'Your first appointment is an assessment. Your physiotherapist asks about your symptoms, medical history, medications and the activities you find difficult, then looks at how the joint moves, your strength, and how you walk or use the affected limb.',
          'Bring a list of your medications, any imaging or specialist reports you already have, and comfortable clothing that lets the joint be examined. You will leave with an explanation of the findings and the proposed next steps. See [what to expect at your first visit](/first-visit).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need a referral or a diagnosis to book arthritis physiotherapy?',
        answer:
          'No. You can book directly with Pro-Motion Physiotherapy. Some benefits plans require a doctor’s referral before they reimburse, so check with your insurer first. If your symptoms suggest an inflammatory arthritis that has not been assessed, your physiotherapist may recommend that you also see a physician.',
      },
      {
        question: 'Is exercise safe when I have arthritis?',
        answer:
          'For most people with arthritis, staying active is part of managing the condition. Exercise is adjusted to the joint, your symptoms and your current fitness. Your physiotherapist explains which movements to continue, which to modify and what to do during a flare-up.',
      },
      {
        question: 'Can physiotherapy cure arthritis?',
        answer:
          'No. Physiotherapy does not cure arthritis or reverse joint changes. The aim is to help you manage pain and stiffness, stay as active as you can and keep doing the tasks that matter to you. Results vary from person to person.',
      },
      {
        question: 'Is arthritis physiotherapy covered by insurance?',
        answer:
          'Many extended health plans include physiotherapy, and Pro-Motion can bill many insurers directly. Coverage and limits depend on your plan, and direct billing does not guarantee full payment. Ask reception before your visit if you are unsure.',
      },
    ],
    visit: {
      heading: 'Arthritis physiotherapy in St. Vital, Winnipeg',
      paragraphs: [
        'Pro-Motion Physiotherapy is at Unit 4 - 567 St. Anne’s Rd in St. Vital, Winnipeg, and is open seven days a week. [Book an assessment online](book:service-text) or call (204) 560-2999. Our [insurance page](/insurance) lists the plans we bill directly.',
        'Related care: [hip and knee pain physiotherapy](/services/hip-knee-pain-relief), [chronic pain physiotherapy](/services/chronic-pain-relief) and [rehabilitation before and after surgery](/services/pre-post-surgical-conditions). You may also find our guide to [knee pain on stairs](/blogs/knee-pain-stairs-winnipeg) useful.',
      ],
    },
  },

  'wheelchair-seating-positioning': {
    seoTitle: 'Wheelchair Seating & Positioning in Winnipeg | Pro-Motion',
    seoDescription:
      'Wheelchair seating and positioning assessments in St. Vital, Winnipeg. Discuss posture, comfort, pressure concerns and equipment options at Pro-Motion.',
    h1: 'Wheelchair Seating & Positioning Assessments in Winnipeg',
    summary:
      'Seating and positioning assessments for people who use a manual or power wheelchair, at our St. Vital clinic on St. Anne’s Road.',
    sections: [
      {
        heading: 'Who a seating assessment is for',
        paragraphs: [
          'A seating and positioning assessment is for people who spend much of the day in a manual or power wheelchair, and for the family members and caregivers who support them.',
          'It may help if you slide forward or lean to one side, feel uncomfortable after a short time in the chair, have noticed red or sore areas on your skin, find it harder to propel, transfer or reach, or are using a chair that no longer fits after a change in your health, weight or daily routine.',
        ],
      },
      {
        heading: 'Conditions and situations we see',
        list: [
          'Spinal cord injury, stroke, multiple sclerosis, cerebral palsy and other neurological conditions',
          'Amputation, arthritis, or reduced mobility with ageing',
          'Postural changes such as a tilted pelvis, a rounded back or leaning to one side',
          'Discomfort, fatigue or pain while sitting',
          'Concerns about pressure on the skin, or a history of pressure injuries',
          'A first wheelchair, or a chair or cushion that is due for review',
        ],
        closing: [
          'An open sore, new skin breakdown, or redness that does not fade after pressure is removed needs prompt attention from a nurse or doctor.',
        ],
      },
      {
        heading: 'What the assessment involves',
        paragraphs: [
          'Your clinician looks at how you sit in your current chair: posture, joint movement, balance, skin concerns, transfers, and how you move the chair through your day. Depending on the findings, recommendations may include:',
        ],
        list: [
          'Changes to the chair’s set-up, such as seat depth, back support, footplate height or armrests',
          'Cushion and back-support options to discuss with your equipment provider',
          'Positioning strategies and a routine for shifting your weight',
          'Exercises or stretches that support your sitting posture, where appropriate',
          'Guidance for caregivers on positioning and transfers',
          'A review after changes have been made',
        ],
        closing: [
          'Recommendations are discussed with you and, with your consent, shared with your equipment vendor or care team. Equipment itself is supplied by a vendor; whether it is funded is decided by your funder.',
        ],
      },
      {
        heading: 'Your first visit',
        paragraphs: [
          'Come in the wheelchair and cushion you use most, and bring any other supports you sit with. It also helps to bring the make, model and age of the chair, the name of the supplier, a list of your medical conditions and medications, and any earlier seating or equipment reports. A caregiver or family member is welcome to attend.',
          'When you book, tell reception the appointment is for wheelchair seating so the team can confirm the appropriate appointment length and provider, and ask about clinic access and parking. See [what to expect at your first visit](/first-visit).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need a referral for a wheelchair seating assessment?',
        answer:
          'You can contact Pro-Motion Physiotherapy directly without a referral. Some funders and benefits plans ask for a referral or a written prescription before they pay for an assessment or equipment, so check their requirements first.',
      },
      {
        question: 'Will the assessment get me a new wheelchair or cushion?',
        answer:
          'The assessment gives you recommendations about seating, positioning and equipment options. Equipment is supplied by a vendor, and whether it is funded is decided by your funder, such as a provincial program, MPI, WCB or a private plan. An assessment does not guarantee approval.',
      },
      {
        question: 'How often should wheelchair seating be reviewed?',
        answer:
          'There is no fixed schedule. A review is worth arranging when your comfort, posture, skin, weight, health or daily routine changes, or when the chair or cushion shows wear.',
      },
      {
        question: 'Can a caregiver or family member come to the appointment?',
        answer:
          'Yes. Caregivers often help with positioning and transfers, so it is useful for them to hear the recommendations and ask questions.',
      },
    ],
    visit: {
      heading: 'Wheelchair seating assessments in St. Vital, Winnipeg',
      paragraphs: [
        'Pro-Motion Physiotherapy is at Unit 4 - 567 St. Anne’s Rd in St. Vital, Winnipeg, and is open seven days a week. Call (204) 560-2999 to arrange a seating assessment, or [book online](book:service-text).',
        'Related care: [pressure management](/services/pressure-management), [mobility and adaptive equipment](/services/mobility-adaptive-equipment), [home accessibility assessments](/services/home-accessibility-assessments) and [fall prevention](/services/fall-prevention).',
      ],
    },
  },
}

/**
 * In-content links from related pages to the guides above, so each guide is
 * reached from relevant services and articles as well as the navigation lists.
 */
export const relatedCareLinks: Record<string, { href: string; label: string }[]> = {
  'hip-knee-pain-relief': [{ href: '/services/arthritis-pain-relief', label: 'arthritis physiotherapy' }],
  'chronic-pain-relief': [
    { href: '/services/arthritis-pain-relief', label: 'arthritis physiotherapy' },
    { href: '/blogs/how-exercise-based-therapy-supports-chronic-pain', label: 'how exercise-based therapy supports chronic pain' },
  ],
  'fall-prevention': [
    { href: '/services/home-accessibility-assessments', label: 'home accessibility assessments' },
    { href: '/services/mobility-adaptive-equipment', label: 'mobility and adaptive equipment' },
  ],
  'pre-post-surgical-conditions': [{ href: '/services/arthritis-pain-relief', label: 'arthritis physiotherapy' }],
  'pressure-management': [{ href: '/services/wheelchair-seating-positioning', label: 'wheelchair seating and positioning assessments' }],
  'mobility-adaptive-equipment': [{ href: '/services/wheelchair-seating-positioning', label: 'wheelchair seating and positioning assessments' }],
  'home-accessibility-assessments': [{ href: '/services/wheelchair-seating-positioning', label: 'wheelchair seating and positioning assessments' }],
}
