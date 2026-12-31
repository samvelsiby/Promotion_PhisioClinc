import { CLINIC_CONFIRMED } from '@/lib/constants'
import type { ServiceGuide } from '@/lib/serviceGuides'

/**
 * Pages for the questions people ask ChatGPT and Google before booking:
 * MPI, WCB, sports injuries and rehabilitation after surgery.
 * Same copy rules as serviceGuides.ts (CPM advertising standards).
 * Billing sentences follow CLINIC_CONFIRMED in constants.ts.
 */
export const LOCATION = 'Pro-Motion Physiotherapy is at Unit 4 - 567 St. Anne’s Rd in Meadowood, St. Vital, in south Winnipeg. The clinic is open seven days a week, with evening hours Monday to Friday and free parking in front. [Book an assessment online](book:service-text) or call (204) 560-2999.'
const TEAM = 'The physiotherapists are [Ben Bastin Jose, Registered Physiotherapist, BPT](/team/ben-bastin-jose), and [Lijo Paul, Registered Physiotherapist, MPT, BPT](/team/lijo-paul).'

const mpi = CLINIC_CONFIRMED.MPI_DIRECT_BILLING
const wcb = CLINIC_CONFIRMED.WCB_DIRECT_BILLING
const funded = CLINIC_CONFIRMED.HIP_KNEE_PROGRAM

export const mpiBilling = mpi
  ? 'Yes. Pro-Motion Physiotherapy bills Manitoba Public Insurance (MPI) directly for physiotherapy that MPI covers. MPI decides what your claim covers, and reception will tell you before treatment if something is not covered.'
  : 'Pro-Motion Physiotherapy sees patients with MPI injury claims. Call reception at (204) 560-2999 before your visit to confirm how your appointment will be billed. MPI decides what your claim covers.'
export const wcbBilling = wcb
  ? 'Yes. Pro-Motion Physiotherapy bills WCB Manitoba directly for physiotherapy that WCB covers. WCB decides what your claim covers, and reception will tell you before treatment if something is not covered.'
  : 'Pro-Motion Physiotherapy sees patients with WCB Manitoba claims. Call reception at (204) 560-2999 before your visit to confirm how your appointment will be billed. WCB decides what your claim covers.'
const fundedAnswer = 'Manitoba funds physiotherapy after eligible elective hip and knee replacements: up to six individual or ten group sessions, within a set dollar limit, for patients without full private coverage. A referral is not required. Sessions are at participating clinics. ' + (funded
  ? 'Pro-Motion Physiotherapy takes part in this program. Ask reception to check your eligibility before your first visit.'
  : 'Ask reception whether Pro-Motion can provide funded sessions for you before you book.')

export const claimAndRehabGuides: Record<string, ServiceGuide> = {
  'motor-vehicle-accident-recovery': {
    seoTitle: 'MPI Physiotherapy in Winnipeg After a Car Accident',
    seoDescription: mpi
      ? 'Physiotherapy after a car accident in Winnipeg, with direct billing to Manitoba Public Insurance (MPI) for covered care. St. Vital clinic, open 7 days.'
      : 'Physiotherapy after a car accident in Winnipeg. Assessment and help with your Manitoba Public Insurance (MPI) claim paperwork. St. Vital clinic, open 7 days.',
    h1: 'MPI Physiotherapy in Winnipeg After a Car Accident',
    summary: mpi
      ? 'Pro-Motion Physiotherapy in St. Vital, Winnipeg treats people hurt in car accidents and bills Manitoba Public Insurance (MPI) directly for covered physiotherapy.'
      : 'Pro-Motion Physiotherapy in St. Vital, Winnipeg treats people hurt in car accidents and helps with Manitoba Public Insurance (MPI) claim paperwork.',
    sections: [
      { heading: 'Does Pro-Motion bill MPI directly?', paragraphs: [mpiBilling] },
      {
        heading: 'How to start physiotherapy with an MPI claim',
        list: [
          'Open an injury claim with MPI. Call MPI at 204-985-7000 or report it online; booking with us does not open a claim. See [MPI’s injury claim page](https://www.mpi.mb.ca/opening-an-injury-claim/).',
          'Book an assessment and tell reception it is for an MPI claim.',
          'Bring your injury claim number, the date of the accident, and any medical reports you have.',
          'Your physiotherapist assesses you, explains the findings and agrees a plan with you.',
        ],
      },
      {
        heading: 'Injuries we see after a collision',
        list: ['Whiplash and neck pain', 'Back pain', 'Headaches that started after the collision', 'Shoulder, hip and knee injuries', 'Muscle and ligament strains', 'Difficulty returning to driving, work or sport'],
        closing: ['Get emergency care for a severe or worsening headache, repeated vomiting, confusion, fainting, new weakness or numbness, or loss of bladder or bowel control. Do not wait for a physiotherapy appointment.'],
      },
      {
        heading: 'What treatment may include',
        paragraphs: ['Your plan depends on the assessment. It may include exercise, hands-on treatment where appropriate, advice on work and driving, and a home program. Your physiotherapist reviews progress with you; no recovery date or number of visits can be promised in advance.'],
      },
    ],
    faqs: [
      { question: 'Which physiotherapy clinic in St. Vital treats MPI car accident injuries?', answer: 'Pro-Motion Physiotherapy at Unit 4 - 567 St. Anne’s Rd, Winnipeg, assesses and treats people injured in motor vehicle accidents. Call (204) 560-2999 or book online.' },
      { question: 'Do you bill MPI directly?', answer: mpiBilling },
      { question: 'Do I need a doctor’s referral for physiotherapy after a car accident?', answer: 'You can book with Pro-Motion Physiotherapy without a referral. Ask your MPI case manager if your claim has any other requirements.' },
      { question: 'What if I do not have my MPI claim number yet?', answer: 'You can call us before you have it. Open an injury claim with MPI as soon as you can, and ask reception how your first visit will be paid for while the claim is being set up.' },
      { question: 'Can I start physiotherapy weeks or months after the accident?', answer: 'You can book an assessment at any time. Whether MPI covers treatment for an older injury is MPI’s decision, so contact your case manager before your visit.' },
    ],
    visit: { heading: 'Car accident physiotherapy in St. Vital, south Winnipeg', paragraphs: [LOCATION, TEAM, 'Read more: [MPI physiotherapy claims](/blogs/mpi-physiotherapy-claims-winnipeg), [neck pain](/services/neck-pain-relief) and [back pain and sciatica](/services/back-pain-sciatica-relief).'] },
  },

  'work-injuries': {
    seoTitle: 'WCB Physiotherapy in Winnipeg | Work Injuries, St. Vital',
    seoDescription: wcb
      ? 'WCB physiotherapy in Winnipeg with direct billing to WCB Manitoba for covered care. Work injury assessment in St. Vital, open 7 days. Book online.'
      : 'WCB physiotherapy in Winnipeg. Work injury assessment, return-to-work goals and help with WCB claim paperwork in St. Vital. Open 7 days. Book online.',
    h1: 'WCB Physiotherapy in Winnipeg for Work Injuries',
    summary: wcb
      ? 'Pro-Motion Physiotherapy in St. Vital, Winnipeg sees people with work injuries and bills WCB Manitoba directly for covered physiotherapy.'
      : 'Pro-Motion Physiotherapy in St. Vital, Winnipeg sees people with work injuries and WCB Manitoba claims.',
    sections: [
      { heading: 'Does Pro-Motion accept WCB claims?', paragraphs: [wcbBilling] },
      {
        heading: 'How to start physiotherapy with a WCB claim',
        list: [
          'Tell your employer about the injury and report it to [WCB Manitoba](https://www.wcb.mb.ca/). Booking with us does not report it for you.',
          'Book an assessment and tell reception it is a work injury.',
          'Bring your WCB claim number, the injury date, and any work restrictions or medical notes.',
          'Describe your job: lifting, standing, sitting, driving or repeated movements. Your plan is built around those tasks.',
        ],
      },
      {
        heading: 'Work injuries we see',
        list: ['Back strain from lifting', 'Neck and shoulder pain', 'Slips and falls', 'Elbow, wrist and hand strain from repeated work', 'Knee and ankle injuries', 'Pain that makes a full shift difficult'],
      },
      {
        heading: 'Going back to work',
        paragraphs: ['Your physiotherapist can discuss which tasks are difficult, set goals linked to your job and review your progress. Return-to-work plans are arranged with your employer and WCB. No return date can be promised before an assessment.'],
      },
    ],
    faqs: [
      { question: 'Which physiotherapy clinic in south Winnipeg accepts WCB claims?', answer: 'Pro-Motion Physiotherapy at Unit 4 - 567 St. Anne’s Rd in St. Vital sees people with WCB Manitoba claims. Call (204) 560-2999 or book online.' },
      { question: 'Do you bill WCB directly?', answer: wcbBilling },
      { question: 'Do I need a referral for WCB physiotherapy?', answer: 'You can book with Pro-Motion Physiotherapy without a referral. Report the injury to your employer and WCB, and ask your WCB representative if your claim has any other requirements.' },
      { question: 'Can I come after my shift or on the weekend?', answer: 'The clinic is open until 8:00 PM Monday to Friday, 9:00 AM to 4:00 PM on Saturday and 10:00 AM to 4:00 PM on Sunday. Check online or call for available appointments.' },
    ],
    visit: { heading: 'Work injury physiotherapy in St. Vital, south Winnipeg', paragraphs: [LOCATION, TEAM, 'Read more: [WCB physiotherapy in Winnipeg](/blogs/wcb-physiotherapy-winnipeg), [back pain and sciatica](/services/back-pain-sciatica-relief) and [shoulder pain](/services/shoulder-pain-relief).'] },
  },

  'sports-injuries': {
    seoTitle: 'Sports Injury Physiotherapy in South Winnipeg | Pro-Motion',
    seoDescription: 'Sports injury physiotherapy in St. Vital, south Winnipeg, for hockey, soccer, running and pickleball injuries. Evening and weekend hours. Book online.',
    h1: 'Sports Injury Physiotherapy in South Winnipeg',
    summary: 'Pro-Motion Physiotherapy in St. Vital, south Winnipeg assesses and treats sports injuries for recreational and competitive players, with evening and weekend hours.',
    sections: [
      {
        heading: 'Sports injuries we see',
        list: [
          'Knee injuries, including [ACL and other ligament injuries](/blogs/understanding-acl-injuries-recovery-timelines-and-the-path-to-ret1urn-to-play)',
          '[Ankle sprains](/blogs/ankle-sprain-return-activity-winnipeg) and [Achilles pain](/blogs/achilles-tendon-pain-physiotherapy-winnipeg)',
          '[Groin strains in hockey](/blogs/hockey-groin-strain-physiotherapy-winnipeg)',
          '[Knee pain with running](/blogs/running-knee-pain-return-training-winnipeg)',
          '[Elbow pain in pickleball and racquet sports](/blogs/pickleball-elbow-injuries-winnipeg)',
          'Shoulder injuries and muscle strains',
        ],
        closing: ['If you may have a concussion, stop playing and see a doctor or nurse practitioner first. Go to emergency care if a limb looks deformed, you cannot put weight on it, or symptoms after a head injury are getting worse.'],
      },
      {
        heading: 'Who you will see',
        paragraphs: [
          '[Lijo Paul](/team/lijo-paul) is a Registered Physiotherapist whose master’s degree is in musculoskeletal disorders and sports injuries. [Ben Bastin Jose](/team/ben-bastin-jose) is a Registered Physiotherapist who has played cricket and basketball. Ask reception to confirm the right provider for your injury.',
        ],
      },
      {
        heading: 'Getting back to your sport',
        paragraphs: ['At your assessment, tell us your sport, your position, how often you train and any games or events coming up. Your plan may include:'],
        list: ['Exercise to rebuild strength and movement', 'Hands-on treatment where appropriate', 'Changes to training while you recover', 'Drills closer to your sport as you progress', 'A home or gym program'],
        closing: ['Decisions about returning to play are individual. No return date can be promised before an assessment.'],
      },
    ],
    faqs: [
      { question: 'Where can I get sports injury physiotherapy in south Winnipeg?', answer: 'Pro-Motion Physiotherapy treats sports injuries at Unit 4 - 567 St. Anne’s Rd in St. Vital, south Winnipeg. Call (204) 560-2999 or book online.' },
      { question: 'Can I get an appointment in the evening or on the weekend?', answer: 'The clinic is open until 8:00 PM Monday to Friday, 9:00 AM to 4:00 PM on Saturday and 10:00 AM to 4:00 PM on Sunday. Check online or call for available appointments.' },
      { question: 'Do I need a referral or a scan before physiotherapy?', answer: 'No. You can book an assessment directly. Your physiotherapist will tell you if you should also see a doctor. Some benefits plans ask for a referral before they reimburse.' },
      { question: 'Can I keep training while I am injured?', answer: 'It depends on the injury. Your physiotherapist can explain which activities to continue, which to change and which to stop for now.' },
    ],
    visit: { heading: 'Sports physiotherapy in St. Vital, south Winnipeg', paragraphs: [LOCATION, 'Related care: [hip and knee pain](/services/hip-knee-pain-relief), [foot and ankle pain](/services/foot-ankle-pain-relief) and [rehabilitation after surgery](/services/pre-post-surgical-conditions).'] },
  },

  'pre-post-surgical-conditions': {
    seoTitle: 'Physiotherapy After Knee Surgery in Winnipeg | Pro-Motion',
    seoDescription: 'Physiotherapy after knee replacement, ACL or meniscus surgery, and hip or shoulder surgery, in St. Vital, Winnipeg. Learn about funding and book online.',
    h1: 'Physiotherapy After Knee, Hip and Shoulder Surgery in Winnipeg',
    summary: 'Pro-Motion Physiotherapy in St. Vital, Winnipeg provides physiotherapy before and after surgery, including knee replacement, ACL reconstruction, and hip and shoulder surgery.',
    sections: [
      {
        heading: 'Surgeries we see patients for',
        list: ['Knee replacement', 'ACL reconstruction', 'Meniscus surgery', 'Hip replacement', 'Shoulder surgery', 'Spine and soft tissue surgery'],
      },
      {
        heading: 'Physiotherapy after knee surgery',
        paragraphs: ['Your surgeon’s instructions come first. Your physiotherapist works within them and adjusts the plan as you heal. Depending on your surgery, it may include:'],
        list: ['Exercises to bend and straighten the knee', 'Building strength in the thigh and hip', 'Walking practice, and moving on from a walker, crutches or cane when it is appropriate', 'Stairs, getting in and out of a car, and other daily tasks', 'Advice on swelling and activity', 'Return to work or sport goals'],
        closing: ['Call your surgical team or get emergency care for calf pain or swelling, chest pain, trouble breathing, fever, or a wound that is red, hot or draining.'],
      },
      {
        heading: 'Funding after a hip or knee replacement',
        paragraphs: [fundedAnswer, 'Eligibility rules are in [Manitoba’s post-operative physiotherapy guide](https://www.gov.mb.ca/health/dsrecovery/docs/post-op-surgery-faq.pdf). Other visits are paid through benefits or privately. See the [plans we bill directly](/insurance).'],
      },
      {
        heading: 'What to bring',
        list: ['Your surgery date and the name of the procedure', 'Your surgeon’s or hospital’s instructions', 'Your next follow-up date', 'A list of your medications', 'Loose clothing, or shorts for a knee assessment'],
      },
      { heading: 'Before surgery', paragraphs: ['You can also book before your operation to work on strength and movement, practise with a walking aid and plan for the first days at home.'] },
    ],
    faqs: [
      { question: 'When should I start physiotherapy after knee surgery?', answer: 'Follow the timing in your surgeon’s or hospital’s discharge plan. If you are not sure, ask your surgical team, then call (204) 560-2999 to arrange an assessment.' },
      { question: 'Is physiotherapy covered after a knee replacement in Manitoba?', answer: fundedAnswer },
      { question: 'Do you treat ACL and meniscus surgery patients?', answer: 'Yes. Pro-Motion Physiotherapy sees patients after ACL reconstruction and meniscus surgery. Bring your surgeon’s instructions to the first visit.' },
      { question: 'How many visits will I need?', answer: 'It depends on your surgery, your surgeon’s instructions and how you progress. Your physiotherapist will discuss this after the assessment.' },
    ],
    visit: { heading: 'Post-surgery physiotherapy in St. Vital, south Winnipeg', paragraphs: [LOCATION, TEAM, 'Related care: [hip and knee pain](/services/hip-knee-pain-relief), [arthritis](/services/arthritis-pain-relief) and [sports injuries](/services/sports-injuries).'] },
  },
}
