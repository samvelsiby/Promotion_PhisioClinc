import { LOCATION, mpiBilling, wcbBilling } from '@/lib/claimAndRehabGuides'
import type { ServiceGuide, ServiceGuideSection } from '@/lib/serviceGuides'

/**
 * Neck pain, back pain and St. Vital clinic pages.
 * Same copy rules as serviceGuides.ts (CPM advertising standards).
 * MPI and WCB billing sentences follow CLINIC_CONFIRMED in constants.ts.
 */
const CLINICIANS: ServiceGuideSection = {
  heading: 'Who you will see',
  list: [
    '[Lijo Paul](/team/lijo-paul), Registered Physiotherapist, MPT, BPT. Lijo’s master’s degree in physiotherapy is in musculoskeletal disorders and sports injuries. Languages: English, Malayalam, Tamil and Hindi.',
    '[Ben Bastin Jose](/team/ben-bastin-jose), Registered Physiotherapist, BPT. Ben passed the Canadian Physiotherapy Competency Examination in 2021. Languages: English, Hindi, Malayalam and Tamil.',
  ],
  closing: [
    'Both own the clinic. Ask reception which physiotherapist is available for your concern. You can check any physiotherapist’s registration with the [College of Physiotherapists of Manitoba](https://manitobaphysio.com/for-the-public/).',
  ],
}

const paying = (concern: string): ServiceGuideSection => ({
  heading: 'Paying for your visit: MPI, WCB and benefits',
  list: [
    `Car accident (MPI): ${mpiBilling} See [physiotherapy with an MPI claim](/services/motor-vehicle-accident-recovery).`,
    `Work injury (WCB): ${wcbBilling} See [physiotherapy with a WCB claim](/services/work-injuries).`,
    'Extended health benefits: we can bill many plans directly. Direct billing does not guarantee full payment, so check your yearly limit, per-visit limit and any referral rule. See the [plans we bill](/insurance).',
    `No claim or benefits: call reception for the current assessment and follow-up fees before you book your ${concern} appointment.`,
  ],
})

export const painGuides: Record<string, ServiceGuide> = {
  'neck-pain-relief': {
    seoTitle: 'Neck Pain Treatment in Winnipeg | Physiotherapy in St. Vital',
    seoDescription:
      'Neck pain, stiffness or whiplash? See what a physiotherapy visit in St. Vital, Winnipeg involves, who you will see, and how MPI and WCB visits work.',
    h1: 'Neck Pain Physiotherapy in Winnipeg',
    summary:
      'Pro-Motion Physiotherapy in St. Vital assesses and treats neck pain, stiffness, whiplash and pain that travels into the arm. Your first visit is an assessment with a registered physiotherapist.',
    sections: [
      {
        heading: 'Do you need physiotherapy for neck pain?',
        paragraphs: [
          'Not always. Most neck pain lasts only a few weeks, and it usually helps to keep your neck moving. An assessment is worth considering if the pain is not settling, keeps coming back, stops you from working, driving or sleeping, or started with an injury.',
          'You do not need a referral to book. Some benefits plans ask for one before they pay.',
        ],
      },
      {
        heading: 'When neck pain needs medical care first',
        list: [
          'Call 911 if you cannot move your arm or hand after a fall, blow or injury.',
          'Call 911 or go to an emergency department if you have a fever and headache and your neck is too stiff to touch your chin to your chest.',
          'Call 911 if neck pain comes with shortness of breath, sweating, nausea, or arm or jaw pain. These can be signs of a heart attack.',
          'Get medical care right away if you lose control of your bladder or bowels, have trouble walking or balancing, or have difficulty swallowing or breathing.',
          'See a doctor or nurse practitioner about new numbness, tingling or weakness in your arm or hand, pain that wakes you at night, swollen glands or a lump in your neck, or neck pain that began with a fall or injury.',
        ],
      },
      {
        heading: 'Neck problems we see',
        list: [
          'Stiffness and pain when turning your head',
          'Neck pain linked to [desk work](/blogs/neck-pain-desk-work-physiotherapy-winnipeg) or long periods in one position',
          'Whiplash after a [car accident](/services/motor-vehicle-accident-recovery)',
          'Headaches that come with neck pain',
          'Pain, tingling or numbness that travels from the neck into the arm',
          'Neck and shoulder strain from [work](/services/work-injuries)',
        ],
      },
      {
        heading: 'What happens at your first visit',
        paragraphs: ['A first appointment is generally 60 to 75 minutes. Arrive 15 to 20 minutes early to fill in forms.'],
        list: [
          'Conversation: when the pain started, what makes it better or worse, any injury, headaches or arm symptoms, your health history, and what you want to get back to.',
          'Examination: how your neck, shoulders and upper back move. If you have arm symptoms, this can include strength, reflexes and sensation.',
          'Explanation: what the findings suggest, what they do not tell us, and whether you should also see a doctor.',
          'Plan: the options, what you can do at home, and when to review it. You decide whether to go ahead.',
        ],
        closing: ['Wear a top that lets us see your neck and shoulders, and bring any reports you already have. More on [preparing for your first visit](/first-visit).'],
      },
      {
        heading: 'What treatment may include',
        list: [
          'Exercises for movement and strength in the neck, shoulders and upper back',
          'Hands-on treatment, where it is appropriate and you agree to it',
          'Changes to your desk, sleep position, driving or lifting',
          'Advice on staying active while the pain settles',
          'A short home program that you review with your physiotherapist',
        ],
        closing: ['The number of visits depends on your assessment and how you respond. No recovery date can be promised in advance.'],
      },
      CLINICIANS,
      paying('neck pain'),
    ],
    faqs: [
      { question: 'Should I rest my neck or keep it moving?', answer: 'For most neck pain, gentle movement is better than keeping still, and a collar is not recommended unless a doctor tells you to wear one. If the pain followed a fall or collision, get checked before you start exercises.' },
      { question: 'Do I need an X-ray or MRI before physiotherapy?', answer: 'You can book an assessment without a scan. Your physiotherapist will tell you if your symptoms suggest that you should see a doctor about imaging.' },
      { question: 'Can I see a physiotherapist for whiplash with an MPI claim?', answer: `Yes. Bring your claim number and the date of the accident. ${mpiBilling}` },
      { question: 'How many visits will I need for neck pain?', answer: 'It depends on the cause, how long you have had the pain and how you respond. Your physiotherapist will discuss a plan after the assessment and review it with you.' },
    ],
    visit: {
      heading: 'Neck pain physiotherapy in St. Vital, south Winnipeg',
      paragraphs: [
        LOCATION,
        'Related care: [back pain and sciatica](/services/back-pain-sciatica-relief), [shoulder pain](/services/shoulder-pain-relief) and [our St. Vital clinic](/physiotherapy-st-vital-winnipeg).',
      ],
    },
    sources: [{ label: 'Neck pain, NHS', url: 'https://www.nhs.uk/symptoms/neck-pain-and-stiff-neck/' }, { label: 'Neck pain, MedlinePlus', url: 'https://medlineplus.gov/ency/article/003025.htm' }],
  },

  'back-pain-sciatica-relief': {
    seoTitle: 'Back Pain & Sciatica Treatment in Winnipeg | Pro-Motion',
    seoDescription:
      'Back pain or sciatica? See what a physiotherapy visit in St. Vital, Winnipeg involves, who you will see, and how MPI and WCB visits work. Book online.',
    h1: 'Back Pain & Sciatica Physiotherapy in Winnipeg',
    summary:
      'Pro-Motion Physiotherapy in St. Vital assesses and treats low back pain, sciatica and back injuries from work, sport or a car accident. Your first visit is an assessment with a registered physiotherapist.',
    sections: [
      {
        heading: 'Do you need physiotherapy for back pain?',
        paragraphs: [
          'Not always. Back pain often improves within a few weeks, and staying active usually helps more than bed rest. An assessment is worth considering if the pain is not improving, keeps coming back, travels down your leg, or stops you from doing everyday tasks.',
          'You do not need a referral to book. Some benefits plans ask for one before they pay.',
        ],
      },
      {
        heading: 'When back pain is an emergency',
        paragraphs: ['Call 911 or go to an emergency department if you have back pain or sciatica with any of these. Do not wait for a physiotherapy appointment.'],
        list: [
          'New trouble peeing, or loss of bladder or bowel control',
          'Numbness around your genitals or bottom',
          'Weakness, numbness or tingling in both legs',
          'Chest pain',
          'Back pain that began after a serious accident',
        ],
        closing: ['See a doctor or nurse practitioner promptly if you also have a fever, feel generally unwell, are losing weight without trying, or have severe pain that is quickly getting worse.'],
      },
      {
        heading: 'Back pain or sciatica: what is the difference?',
        paragraphs: [
          'Sciatica happens when the sciatic nerve, which runs from your lower back to your feet, is irritated or compressed. It usually causes pain, tingling, numbness or weakness in the bottom and the back of one leg. The leg pain is often worse than the back pain.',
          'If you only have back pain, it is probably not sciatica. The assessment helps to sort out which one fits your symptoms. Sciatica usually gets better in a few weeks to a few months, but it can last longer or come back.',
        ],
      },
      {
        heading: 'Back problems we see',
        list: [
          'Low back pain that is new, long-lasting or keeps returning',
          'Sciatica and other leg pain that starts in the back',
          'Disc problems and spinal stenosis that a doctor has already diagnosed',
          'Back strain from lifting or repeated tasks at [work](/services/work-injuries)',
          'Back pain after a [car accident](/services/motor-vehicle-accident-recovery)',
          'Back pain after [shovelling snow or slipping on ice](/blogs/snow-shovelling-back-pain-slip-on-ice-winnipeg)',
        ],
      },
      {
        heading: 'What happens at your first visit',
        paragraphs: ['A first appointment is generally 60 to 75 minutes. Arrive 15 to 20 minutes early to fill in forms.'],
        list: [
          'Conversation: where you feel the pain, whether it goes into your leg, what sets it off, earlier episodes, your health history, and what you want to get back to.',
          'Examination: how you bend, stand and walk. If you have leg symptoms, this can include strength, reflexes and sensation.',
          'Explanation: what the findings suggest, what they do not tell us, and whether you should also see a doctor.',
          'Plan: the options, what you can do at home, and when to review it. You decide whether to go ahead.',
        ],
        closing: ['Wear clothes you can bend in, and bring any reports you already have. More on [preparing for your first visit](/first-visit).'],
      },
      {
        heading: 'What treatment may include',
        list: [
          'Exercise that starts at a level you can manage and builds up',
          'Hands-on treatment, where it is appropriate and you agree to it',
          'Practice with the movements you find hard, such as lifting, sitting or getting out of bed',
          'Advice on work, sleep and staying active during a flare-up',
          'A short home program that you review with your physiotherapist',
        ],
        closing: ['The number of visits depends on your assessment and how you respond. No recovery date can be promised in advance.'],
      },
      CLINICIANS,
      paying('back pain'),
    ],
    faqs: [
      { question: 'Should I rest in bed with back pain or sciatica?', answer: 'Long periods in bed are not recommended. For most people it helps to keep moving and carry on with daily activities as much as they can. Get medical care first if you have any of the emergency signs on this page.' },
      { question: 'Do I need an MRI before physiotherapy for sciatica?', answer: 'You can book an assessment without a scan. Your physiotherapist will tell you if your symptoms suggest that you should see a doctor about imaging.' },
      { question: 'Can I book if I hurt my back at work?', answer: `Yes. Report the injury to your employer and WCB Manitoba, and bring your claim number if you have one. ${wcbBilling}` },
      { question: 'How many visits will I need for back pain?', answer: 'It depends on the cause, how long you have had the pain and how you respond. Your physiotherapist will discuss a plan after the assessment and review it with you.' },
    ],
    visit: {
      heading: 'Back pain physiotherapy in St. Vital, south Winnipeg',
      paragraphs: [
        LOCATION,
        'Related care: [neck pain](/services/neck-pain-relief), [chronic pain](/services/chronic-pain-relief) and [our St. Vital clinic](/physiotherapy-st-vital-winnipeg). You can also read [what a back pain or sciatica assessment covers](/blogs/back-pain-sciatica-assessment-winnipeg).',
      ],
    },
    sources: [
      { label: 'Back pain, NHS', url: 'https://www.nhs.uk/conditions/back-pain/' },
      { label: 'Sciatica, NHS', url: 'https://www.nhs.uk/conditions/sciatica/' },
    ],
  },
}

/** /physiotherapy-st-vital-winnipeg. Replaces the St. Anne's Road blog post, which redirects here. */
export const ST_VITAL_PATH = '/physiotherapy-st-vital-winnipeg'
export const stVitalGuide: ServiceGuide = {
  seoTitle: 'St. Vital Physiotherapy Clinic on St. Anne’s Rd | Pro-Motion',
  seoDescription:
    'Physiotherapy clinic at 567 St. Anne’s Rd in St. Vital, Winnipeg. Meet the physiotherapists and see hours, parking, distances and MPI and WCB information.',
  h1: 'St. Vital Physiotherapy Clinic on St. Anne’s Road',
  summary:
    'Pro-Motion Physiotherapy is at Unit 4 - 567 St. Anne’s Rd in Meadowood, St. Vital. It is owned by two registered physiotherapists, Ben Bastin Jose and Lijo Paul, and is open seven days a week.',
  sections: [
    {
      heading: 'Address, hours and parking',
      list: [
        'Address: Unit 4 - 567 St. Anne’s Rd, Winnipeg, MB R2M 5B2',
        'Phone: (204) 560-2999',
        'Monday to Friday: 9:00 AM to 8:00 PM',
        'Saturday: 9:00 AM to 4:00 PM',
        'Sunday: 10:00 AM to 4:00 PM',
        'Parking: free, in front of the clinic',
      ],
      closing: ['Opening hours do not guarantee a free appointment time. [Check times online](book:service-text) or call us. If you cannot find the entrance, reception can guide you in by phone.'],
    },
    {
      heading: 'How far is the clinic from you?',
      paragraphs: ['These are approximate road distances. Travel time depends on traffic and your route.'],
      list: [
        'Meadowood: under 1 km',
        'Lavalee and Worthington: about 1.5 to 2 km',
        'Royalwood and the St. Vital Centre area: about 2.5 km',
        'Dakota Crossing and Dakota Community Centre: about 2.7 km',
        'Niakwa Place, Minnetonka and Elm Park: about 4 km',
        'Glenwood and Southdale: about 4 to 4.5 km',
        'River Park South and Island Lakes: about 5 km',
        'Windsor Park and Sage Creek: about 5.5 km',
      ],
      closing: ['Coming by bus? Use the [Winnipeg Transit](https://winnipegtransit.com/) trip planner to find the stop and time that suit you.'],
    },
    CLINICIANS,
    {
      heading: 'What people come to us for',
      list: [
        '[Neck pain, stiffness and whiplash](/services/neck-pain-relief)',
        '[Back pain and sciatica](/services/back-pain-sciatica-relief)',
        '[Shoulder pain](/services/shoulder-pain-relief)',
        '[Hip and knee pain](/services/hip-knee-pain-relief)',
        '[Foot and ankle pain](/services/foot-ankle-pain-relief)',
        '[Sports injuries](/services/sports-injuries)',
        '[Car accident injuries](/services/motor-vehicle-accident-recovery) and [work injuries](/services/work-injuries)',
        '[Rehabilitation before and after surgery](/services/pre-post-surgical-conditions)',
        '[Fall prevention](/services/fall-prevention)',
      ],
      closing: ['See [everything we treat](/what-we-treat).'],
    },
    {
      heading: 'What happens at your first visit',
      paragraphs: [
        'A first appointment is generally 60 to 75 minutes. Your physiotherapist asks about your symptoms, health history and goals, examines how you move, explains the findings and agrees a plan with you. Arrive 15 to 20 minutes early for forms, and wear clothes that let the sore area move.',
        'Bring your benefits card, your MPI or WCB claim number if you have one, and any reports you already have. More on [preparing for your first visit](/first-visit).',
      ],
    },
    paying('physiotherapy'),
  ],
  faqs: [
    { question: 'Do I need a referral to see a physiotherapist in St. Vital?', answer: 'No. You can book directly. Some benefits plans ask for a referral before they pay, so check with your insurer.' },
    { question: 'Is there a physiotherapist in St. Vital open in the evening or on weekends?', answer: 'Pro-Motion Physiotherapy is open until 8:00 PM Monday to Friday, 9:00 AM to 4:00 PM on Saturday and 10:00 AM to 4:00 PM on Sunday. Check online or call for available appointments.' },
    { question: 'Do you see patients with MPI or WCB claims?', answer: `Yes. ${mpiBilling} ${wcbBilling}` },
    { question: 'Is there parking at the clinic?', answer: 'Yes. Parking is free in front of the clinic at Unit 4 - 567 St. Anne’s Rd.' },
  ],
  visit: {
    heading: 'Book at our St. Vital clinic',
    paragraphs: ['[Book an assessment online](book:service-text) or call (204) 560-2999. Not sure what to book? Call and tell reception what is bothering you.'],
  },
}
