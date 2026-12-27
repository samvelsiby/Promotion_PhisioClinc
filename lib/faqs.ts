import { CLINIC_CONFIRMED } from '@/lib/constants'

export interface FAQItem {
  question: string
  answer: string
}

const mpi = CLINIC_CONFIRMED.MPI_DIRECT_BILLING
const wcb = CLINIC_CONFIRMED.WCB_DIRECT_BILLING

export const faqs: FAQItem[] = [
  {
    question: 'Where is Pro-Motion Physiotherapy, and who works there?',
    answer:
      'Pro-Motion Physiotherapy is a clinic at Unit 4 - 567 St. Anne’s Rd in Meadowood, St. Vital, in south Winnipeg. It is owned by two Registered Physiotherapists, Ben Bastin Jose and Lijo Paul. The clinic is open seven days a week, with evening hours Monday to Friday, and has free parking. You can book without a referral, online or at (204) 560-2999.',
  },
  {
    question: 'Do you see patients with MPI or WCB claims?',
    answer:
      `Yes. Pro-Motion Physiotherapy sees people injured in car accidents and at work. ${mpi && wcb ? 'We bill MPI and WCB Manitoba directly for care they cover.' : mpi ? 'We bill MPI directly for care it covers. Ask reception how a WCB visit is billed.' : wcb ? 'We bill WCB Manitoba directly for care it covers. Ask reception how an MPI visit is billed.' : 'Call reception before your visit to confirm how it will be billed.'} Bring your claim number and the date of injury.`,
  },
  {
    question: 'Do I need a referral to see a physiotherapist?',
    answer:
      'No, you do not need a doctor\'s or other healthcare provider\'s referral to see a physiotherapist. Anyone can book an appointment, just give us a call! Physiotherapy can help people of all ages with a wide variety of conditions, including orthopedic and sports injuries, neurological disorders, cardiorespiratory issues, hand and workplace injuries, motor vehicle accidents, ergonomic and posture concerns, and geriatric care. Note: Some insurance plans may require a doctor\'s referral for coverage. Please check with your provider before your appointment.',
  },
  {
    question: 'What do physiotherapists do?',
    answer:
      'Physiotherapists assess, treat, and educate individuals to help them recover from injuries, improve movement, and enhance overall well-being. Their goal is to help you live your healthiest and most active lifestyle.',
  },
  {
    question: 'What should I bring to my first appointment?',
    answer:
      'Please bring: (1) A referral (if you have one) from your doctor, dentist, nurse practitioner, or another healthcare provider, (2) Your claim number and date of injury if your visit is related to a workplace injury or motor vehicle accident, (3) Your insurance card (for direct billing, if applicable), (4) Comfortable clothing — shorts if we\'re assessing your lower body, or a tank top for upper body assessments.',
  },
  {
    question: 'What can I expect at my first visit?',
    answer:
      'Free parking is available in front of the clinic. Please arrive 15–20 minutes early to complete a few forms (contact info, insurance details, and basic health information). Your physiotherapist will conduct a detailed assessment, discuss your condition and diagnosis, begin your treatment and provide a personalized home exercise plan. Your initial appointment lasts about 60–75 minutes, and follow-up visits are typically 45–60 minutes.',
  },
  {
    question: 'How many treatments will I need?',
    answer:
      'The number of sessions varies depending on factors such as the type and severity of your injury, your age and overall health, and how consistently you follow your home exercise program. Your physiotherapist will create a treatment plan tailored to your needs and adjust it as you progress.',
  },
  {
    question: 'Do you direct bill insurance companies?',
    answer:
      'Yes! Pro-Motion Physiotherapy can direct bill most insurance providers, including Manitoba Blue Cross, Great-West Life / Canada Life, Coughlin & Associates, Green Shield, Chamber of Commerce, Maximum Benefits, SSQ, ClaimSecure, Medavie Blue Cross, National Blue Cross, Johnson Group / Johnson Inc., and Interim Federal Health Program. If your provider isn\'t listed, please contact us to confirm.',
  },
  {
    question: 'Can I book appointments online?',
    answer:
      'Yes! You can conveniently book your appointments online using our booking system. If you experience any issues booking online, please call us directly and we\'ll assist you right away.',
  },
  {
    question: 'Does Manitoba Health cover physiotherapy at private clinics?',
    answer:
      'Routine private-clinic physiotherapy is generally paid through extended health benefits or directly by the patient. Manitoba publishes a program for eligible elective hip and knee replacement rehabilitation; confirm current eligibility and clinic participation before booking. Other public programs may have their own eligibility requirements.',
  },
  {
    question: 'What are your hours of operation?',
    answer:
      'Pro-Motion Physiotherapy is open Monday to Friday: 9:00 AM – 8:00 PM, Saturday: 9:00 AM – 4:00 PM, and Sunday: 10:00 AM – 4:00 PM.',
  },
  {
    question: 'What is your cancellation policy?',
    answer:
      'We understand that schedules can change. Please notify us at least 24 hours in advance if you need to reschedule or cancel. A $25 fee applies for late cancellations.',
  },
]
