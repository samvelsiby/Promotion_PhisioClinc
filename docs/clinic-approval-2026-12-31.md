# Clinic approval and SEO follow-up, 31 December 2026

Branch `seo/neck-back-st-vital`. Nothing here is live. Merging to `main` deploys it.

## 1. Approve before it goes live (Ben or Lijo)

- [ ] `/services/neck-pain-relief`
- [ ] `/services/back-pain-sciatica-relief`
- [ ] `/physiotherapy-st-vital-winnipeg` (new page; the St. Anne's Road blog post redirects here)

Please check the warning signs, the examination and treatment lists, and both physiotherapists' credentials and languages.

To show "Reviewed by" on one of these pages, add `review: { reviewer: 'lijo-paul', date: 'YYYY-MM-DD' }` to its entry in `lib/painGuides.ts`, using the real reviewer (`lijo-paul` or `ben-bastin-jose`) and date.

## 2. Billing questions

1. Does the clinic bill MPI directly?
2. Does the clinic bill WCB directly?

Until both are confirmed, these pages say to call reception about how the visit is billed. After a yes, change `CLINIC_CONFIRMED` in `lib/constants.ts` and the wording updates.

## 3. Blog reviews (34 posts)

Every post shows "By Pro-Motion Physiotherapy". A physiotherapist's name appears only after both fields are set in Sanity: **Reviewed by** and **Date reviewed**. Do not fill these in for a physiotherapist who has not read the post.

| Post | Note | Reviewer | Date |
|---|---|---|---|
| [ACL Recovery Time: How Long Before You Can Play Again?](https://www.promotionphysiotherapy.ca/blogs/understanding-acl-injuries-recovery-timelines-and-the-path-to-ret1urn-to-play) | First. Names real athletes and gives recovery times (9–12 months, 3–6 months, 4–12 weeks). Check each time and add a source | | |
| [Whiplash After a Car Accident in Winnipeg: MPI Physio Guide](https://www.promotionphysiotherapy.ca/blogs/whiplash-after-a-car-accident-mpi-why-your-recovery-deserves-more-than-a-referral) | First. "Extensive experience", "effective recovery requires" and "regaining full movement" need rewording | | |
| [Hockey Groin Strain: Recovery and Return to Skating](https://www.promotionphysiotherapy.ca/blogs/hockey-groin-strain-physiotherapy-winnipeg) | Second. Now links to the new pages | | |
| [Is Physiotherapy Covered by Manitoba Health?](https://www.promotionphysiotherapy.ca/blogs/is-physiotherapy-covered-by-manitoba-health) | Second. Now links to the new pages | | |
| [Neck Pain After Desk Work in Winnipeg: When to Book Physio](https://www.promotionphysiotherapy.ca/blogs/neck-pain-desk-work-physiotherapy-winnipeg) | Second. Supports the neck page | | |
| [Back Pain or Sciatica? Your Winnipeg Physio Assessment](https://www.promotionphysiotherapy.ca/blogs/back-pain-sciatica-assessment-winnipeg) | Second. Supports the back page | | |
| [MPI Physiotherapy in Winnipeg After a Car Accident](https://www.promotionphysiotherapy.ca/blogs/mpi-physiotherapy-claims-winnipeg) | Second. Check billing wording | | |
| [WCB Physiotherapy in Winnipeg: What to Bring and Expect](https://www.promotionphysiotherapy.ca/blogs/wcb-physiotherapy-winnipeg) | Second. Check billing wording | | |
| [Knee Pain While Running in Winnipeg: When to See a Physio](https://www.promotionphysiotherapy.ca/blogs/running-knee-pain-return-training-winnipeg) |  | | |
| [Dakota Community Centre: Staying Active in St. Vital](https://www.promotionphysiotherapy.ca/blogs/dakota-community-centre-staying-active-st-vital) |  | | |
| [Physiotherapy Open Sunday in Winnipeg: Weekend Hours](https://www.promotionphysiotherapy.ca/blogs/physiotherapy-open-sunday-winnipeg) |  | | |
| [Pickleball Elbow and Other Common Pickleball Injuries](https://www.promotionphysiotherapy.ca/blogs/pickleball-elbow-injuries-winnipeg) |  | | |
| [Hurt Your Back Shovelling Snow or Slipped on Ice?](https://www.promotionphysiotherapy.ca/blogs/snow-shovelling-back-pain-slip-on-ice-winnipeg) |  | | |
| [Walking and Running in St. Vital: Trails and Injury Tips](https://www.promotionphysiotherapy.ca/blogs/walking-running-st-vital-park-trails-injury-prevention) |  | | |
| [Wrist Pain at Work in Winnipeg: When to Book Physiotherapy](https://www.promotionphysiotherapy.ca/blogs/wrist-hand-pain-work-physiotherapy-winnipeg) |  | | |
| [Athletic Therapist vs Physiotherapist: What's the Difference](https://www.promotionphysiotherapy.ca/blogs/physiotherapy-vs-athletic-therapy-winnipeg) |  | | |
| [Frozen Shoulder: Why Your Shoulder Feels Stuck](https://www.promotionphysiotherapy.ca/blogs/frozen-shoulder-physiotherapy-winnipeg) |  | | |
| [Achilles Tendon Pain: When Walking or Running Hurts](https://www.promotionphysiotherapy.ca/blogs/achilles-tendon-pain-physiotherapy-winnipeg) |  | | |
| [Elbow Pain in Winnipeg: Is It Tennis Elbow?](https://www.promotionphysiotherapy.ca/blogs/tennis-elbow-symptoms-physiotherapy-winnipeg) |  | | |
| [After an ankle sprain: returning to activity in Winnipeg](https://www.promotionphysiotherapy.ca/blogs/ankle-sprain-return-activity-winnipeg) |  | | |
| [Heel Pain on Your First Steps: Physio Care in Winnipeg](https://www.promotionphysiotherapy.ca/blogs/heel-pain-first-steps-winnipeg) |  | | |
| [Jaw Pain and Clicking (TMJ): Physiotherapy in Winnipeg](https://www.promotionphysiotherapy.ca/blogs/jaw-pain-clicking-physiotherapy-winnipeg) |  | | |
| [Knee Pain on Stairs: What to Ask Your Physiotherapist](https://www.promotionphysiotherapy.ca/blogs/knee-pain-stairs-winnipeg) |  | | |
| [Shoulder Pain Reaching Overhead: A Winnipeg Physio Guide](https://www.promotionphysiotherapy.ca/blogs/shoulder-pain-reaching-overhead-winnipeg) |  | | |
| [Choosing a Physiotherapy Clinic in St. Vital: Checklist](https://www.promotionphysiotherapy.ca/blogs/choosing-physiotherapy-st-vital) | Has its own "By Pro Motion Physiotherapy" line in the text. Delete it in Sanity, because the page now adds one | | |
| [Direct Billing Physiotherapy in Winnipeg: What to Ask](https://www.promotionphysiotherapy.ca/blogs/direct-billing-physiotherapy-winnipeg) |  | | |
| [Do You Need a Doctor's Referral for Physio in Winnipeg?](https://www.promotionphysiotherapy.ca/blogs/physiotherapy-referral-winnipeg) |  | | |
| [First Physiotherapy Appointment: 7 Questions to Ask](https://www.promotionphysiotherapy.ca/blogs/questions-first-physiotherapy-assessment) |  | | |
| [Fall Prevention Physiotherapy for Seniors in Winnipeg](https://www.promotionphysiotherapy.ca/blogs/fall-prevention-physiotherapy-in-winnipeg-protecting-seniors-from-the-rising-risk-of-falls) |  | | |
| [What Is Physiotherapy and When Should You See a Physio?](https://www.promotionphysiotherapy.ca/blogs/what-is-physiotherapy-and-when-should-you-see-a-physiotherapist) |  | | |
| [Simple Stretches to Ease Desk Job Tension](https://www.promotionphysiotherapy.ca/blogs/simple-stretches-to-ease-desk-job-tension) |  | | |
| [How Exercise-Based Therapy Supports Chronic Pain](https://www.promotionphysiotherapy.ca/blogs/how-exercise-based-therapy-supports-chronic-pain) |  | | |
| [Recovering After a Motor Vehicle Accident](https://www.promotionphysiotherapy.ca/blogs/recovering-after-a-motor-vehicle-accident) |  | | |
| [5 Signs It’s Time to See a Physiotherapist](https://www.promotionphysiotherapy.ca/blogs/1-5-signs-it-s-time-to-see-a-physiotherapist) |  | | |

## 4. The 404s

- `/careers` has been linked from the footer of every page since the 17 December redesign, and the page does not exist. The link is removed on this branch.
- The whiplash post used to contain about 20 malformed links such as `https:/www...`. Browsers and Google read those as addresses nested under the post. No live page contains them now, and no CMS document changed in December.
- Those nested addresses return 410 or 404 on purpose. Search Console appears to count 410 under "Not found (404)", so the rise is most likely Google revisiting old addresses after the 7 December fix. This is an inference until the 35 addresses are exported.
- To confirm: Search Console > Pages > Not found (404) > Export. Addresses nested under the whiplash post need no action. Anything else needs a look.

## 5. Links and reviews

Checked 31 December. SE Ranking lists 9 linking domains and Serpstat counts 2. Neither index is complete.

| Linking domain | Type |
|---|---|
| findphysio.ca, lastminutephysio.com, doineedaphysiotherapist.com | Physiotherapy directories, judging by name |
| rtstics.com | The website's agency |
| jennawakely.com, availablemassages.ca, top10easy.com, directindex.org, sbojet.org | Not opened |

None of these is a Winnipeg community, club or professional-association site. Ask in this order:

1. Physiotherapy association (Manitoba branch) clinic or member directory: does Ben's or Lijo's entry link to the website?
2. Dakota Community Centre and St. Vital sports clubs: a sponsor or partner listing, only for a real sponsorship.
3. St. Vital business association member listing.
4. Correct any directory with an old address or the wrong city. Use exactly: Pro-Motion Physiotherapy, Unit 4 - 567 St. Anne's Rd, Winnipeg, MB R2M 5B2, (204) 560-2999.

**Reviews:** do not ask patients for reviews. The compliance notes for this site treat that as soliciting testimonials under the College's advertising rules. The clinic can reply to reviews that arrive unprompted, without confirming that the person is a patient. Ask the College before changing this.

## 6. Measuring progress

- Search Console > Performance > Search results > Compare > last 28 days with the previous 28 days.
- Query filter > Custom (regex) > Doesn't match: `(?i)pro.?\s?motion|promotion|lijo paul|ben bastin`
- Record clicks and impressions for the whole site, then for each of the three pages in section 1.
- Save a baseline on the day this goes live. Make the first comparison 28 days later.
- Search Console hides some rare queries, so filtered totals are lower than the real number. Compare filtered with filtered only.

| 28 days ending | Non-brand clicks | Impressions | Neck | Back | St. Vital |
|---|---|---|---|---|---|
| Launch day (baseline) | | | | | |
