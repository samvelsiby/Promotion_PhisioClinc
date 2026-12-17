export function getConditionName(title: string): string {
  const map: Record<string, string> = {
    'TMJ Dysfunction': 'TMJ & Jaw Pain',
    'Neck Pain Relief': 'Neck Pain',
    'Shoulder Pain Relief': 'Shoulder Pain',
    'Elbow, Wrist & Hand Pain Relief': 'Elbow, Wrist & Hand Pain',
    'Back Pain & Sciatica Relief': 'Back Pain & Sciatica',
    'Hip & Knee Pain Relief': 'Hip & Knee Pain',
    'Foot & Ankle Pain Relief': 'Foot & Ankle Pain',
    'Chronic Pain Relief': 'Chronic Pain',
    'Arthritis Pain Relief': 'Arthritis',
    'Sports Injuries': 'Sports Injury',
    'Work Injuries, WCB & Work Related Injury': 'WCB & Work Injury',
    'Motor Vehicle Accident Injuries (MPI)': 'MPI & Motor Vehicle Accident',
    'Pre & Post-Surgical Rehabilitation': 'Pre & Post-Surgical',
    'Home Accessibility Assessments': 'Home Accessibility',
    'Mobility & Adaptive Equipment': 'Mobility & Adaptive Equipment',
    'Wheelchair Seating & Positioning': 'Wheelchair Seating',
    'Pressure Management': 'Pressure Management',
    'Fall Prevention': 'Fall Prevention',
  }

  return map[title] ?? title.replace(/ Relief$/, '')
}

/**
 * Titles for pages whose Search Console queries use other words than the service
 * name ("treatment", "MPI", "WCB", "rehab"). 60 characters at most; factual only,
 * no superlatives (CPM advertising rules).
 */
const SEO_TITLES: Record<string, string> = {
  'neck-pain-relief': 'Neck Pain Treatment in Winnipeg | Physiotherapy in St. Vital',
  'back-pain-sciatica-relief': 'Back Pain & Sciatica Treatment in Winnipeg | Pro-Motion',
  'sports-injuries': 'Sports Physiotherapy & Injury Rehab in Winnipeg | Pro-Motion',
  'motor-vehicle-accident-recovery': 'MPI Car Accident Physiotherapy in Winnipeg | Pro-Motion',
  'work-injuries': 'WCB Physiotherapy in Winnipeg | Work Injury Treatment',
  'pre-post-surgical-conditions': 'Pre & Post-Surgery Physiotherapy in Winnipeg | Pro-Motion',
  'shoulder-pain-relief': 'Shoulder Pain Physiotherapy in Winnipeg | St. Vital Clinic',
  'hip-knee-pain-relief': 'Hip & Knee Pain Physiotherapy in Winnipeg | St. Vital Clinic',
  'chronic-pain-relief': 'Chronic Pain Physiotherapy in Winnipeg | Pain Management',
  'fall-prevention': 'Fall Prevention Physiotherapy for Seniors in Winnipeg',
}

export function getServiceSeoTitle(title: string, slug?: string): string {
  return (slug && SEO_TITLES[slug]) || `${getConditionName(title)} Physiotherapy in Winnipeg | Pro-Motion`
}

export function getServiceH1(title: string): string {
  return `${getConditionName(title)} Physiotherapy in Winnipeg`
}

/** Page-specific summaries describe the appointment rather than promising results. */
export function getServiceSeoDescription(slug: string, fallback: string): string {
  const descriptions: Record<string, string> = {
    'tmj-dysfunction': 'TMJ and jaw pain physiotherapy in St. Vital, Winnipeg. Discuss chewing discomfort, jaw movement and assessment options at Pro-Motion. Book an appointment.',
    'back-pain-sciatica-relief': 'Back pain and sciatica physiotherapy in St. Vital, Winnipeg. Discuss symptoms, movement and a care plan at Pro-Motion on St. Anne’s Road. Book an assessment.',
    'motor-vehicle-accident-recovery': 'Physiotherapy after a car accident in Winnipeg. Assessment at Pro-Motion in St. Vital and help with your Manitoba Public Insurance (MPI) claim paperwork.',
    'work-injuries': 'Work-injury physiotherapy in St. Vital, Winnipeg. Discuss your job demands, rehabilitation goals and WCB billing arrangements with Pro-Motion. Book an assessment.',
    'elbow-wrist-hand-pain-relief': 'Elbow, wrist and hand pain physiotherapy in St. Vital, Winnipeg. Discuss tennis elbow, carpal tunnel or wrist strain with Pro-Motion. Book an assessment.',
    'fall-prevention': 'Fall prevention physiotherapy in St. Vital, Winnipeg. Discuss balance, strength and home safety with Pro-Motion before booking a fall-risk assessment.',
    'neck-pain-relief': 'Neck pain, stiffness, headaches or whiplash? See a registered physiotherapist in St. Vital, Winnipeg for an assessment and a treatment plan. Book online.',
    'shoulder-pain-relief': 'Shoulder pain physiotherapy in St. Vital, Winnipeg. Discuss rotator cuff pain, frozen shoulder or reaching overhead with Pro-Motion. Book an assessment.',
    'hip-knee-pain-relief': 'Hip and knee pain physiotherapy in St. Vital, Winnipeg. Discuss pain on stairs, running or after surgery with Pro-Motion on St. Anne’s Road. Book online.',
    'sports-injuries': 'Sports injury physiotherapy in St. Vital, Winnipeg for hockey, soccer, running and pickleball injuries. Assessment and return-to-sport planning. Book online.',
    'pre-post-surgical-conditions': 'Physiotherapy before and after surgery in Winnipeg: knee or hip replacement, ACL reconstruction, shoulder and spine. Book at Pro-Motion in St. Vital.',
    'chronic-pain-relief': 'Chronic pain physiotherapy in St. Vital, Winnipeg. Discuss long-term pain, activity and exercise-based care with a registered physiotherapist. Book online.',
    'foot-ankle-pain-relief': 'Foot and ankle physiotherapy in St. Vital, Winnipeg. Discuss heel pain, Achilles pain or an ankle sprain with Pro-Motion. Book an assessment.',
  }
  return descriptions[slug] ?? fallback
}
