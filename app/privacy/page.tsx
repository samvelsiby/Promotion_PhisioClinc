import Link from 'next/link'
import { COMPANY_CONTACT } from '@/lib/constants'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata('Website Privacy & Cookies | Pro-Motion', 'What the Pro-Motion Physiotherapy website collects, why, how long it is kept, your cookie choices and your privacy rights in Manitoba.', '/privacy')

export default function PrivacyPage() {
  return <main className="mx-auto max-w-3xl px-5 pb-20 pt-40 text-gray-900">
    <p className="text-sm font-semibold text-[#c8101e]">Pro-Motion Physiotherapy</p>
    <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Website privacy &amp; cookies</h1>
    <div className="prose prose-gray mt-8 max-w-none prose-headings:font-semibold prose-a:text-[#c8101e]">
      <p>This notice explains the website’s analytics and cookie controls. It does not replace the information and consent provided when you arrange or receive clinical care.</p>
      <h2>Your cookie choice</h2>
      <p>Analytics and advertising-measurement cookies stay off until you select “Accept optional”. Until then, Google Analytics and Google Ads conversion measurement run in a cookieless mode (Google Consent Mode) that sets no cookies and sends no identifiers, so we only see modelled, anonymous totals. Your IP address still reaches Google as part of the network request and is used only to estimate an approximate location before being discarded. Datafast does not load at all until you accept. Selecting “Reject optional” keeps it that way and never affects booking links. Use “Cookie settings” in the footer to change your choice.</p>
      <p>We store your choice in your browser’s local storage for up to 180 days. This storage remembers your preference; it is not used for analytics. If browser storage is blocked, your choice may need to be made again on your next visit.</p>
      <h2>Optional analytics and advertising measurement</h2>
      <p>When you accept, Google Analytics and Datafast receive information about visits and interactions, such as pages viewed, browser and device information, referral information, and network information including your IP address. They may use cookies or similar identifiers to measure website use. Provider processing may occur outside Canada.</p>
      <p>If you arrive from one of our Google advertisements and accept, Google Ads may also use a cookie to record that an advertisement led to a booking-link click or an enquiry form submission. Only the fact that the action happened is sent: never what you type, your name, your contact details or anything about your health. We do not use remarketing or personalised advertising, and we do not send Google your email address or phone number.</p>
      <p>Learn more in the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google privacy policy</a> and <a href="https://datafa.st/privacy" target="_blank" rel="noopener noreferrer">Datafast privacy policy</a>.</p>
      <p>Withdrawing consent reloads this page to stop the loaded analytics tools and removes accessible analytics and advertising-measurement cookies set at the website root. Withdrawal stops future collection through these tools; it does not erase information already received by a provider.</p>
      <h2>Maps and external booking</h2>
      <p>The footer map connects to Google only after you select “Load Google map”. Loading it may share your IP address and browser information with Google and allow Google cookies. You can also use the directions link to open Google Maps separately.</p>
      <p>Online booking links pass through a short redirect on this website before opening the Juvonno portal. The redirect counts the click on our own server (which button, which page, country, device type and any campaign tags already in the link) without setting cookies or storing identifiers, then forwards you to Juvonno. Campaign tags in the link, which can include an advertisement click code, are passed on to the booking portal.</p>
      <p>The booking portal also counts booking steps for the clinic: that the booking pages were opened, that a service and a time were chosen, and that a request was sent. Each count carries only the step, whether the visit came from this website or an advertisement, and the campaign name from the link you followed. It never includes anything you type, sets no cookie, and is not linked to your identity or to an advertisement click code.</p>
      <p>Separately, the booking portal uses a Google Ads measurement cookie. It is set on the booking portal, not on this website, so the cookie buttons here do not control it. If you arrived from one of our Google advertisements and the link carried an advertisement click code, the portal stores that code in the cookie and tells Google when a booking request is completed, so we can see that the advertisement led to a booking. Only the fact that a request was completed is sent, with the click code: never the service, date or time you chose, your name, your contact details or anything about your health. It is not used for remarketing or personalised advertising.</p>
      <h2>Visit counting</h2>
      <p>The website also runs a cookieless visit counter operated for the clinic by RTSTICS. It records pages viewed and clicks on booking, phone and contact links. It sets no cookies and stores no identifiers: visits are grouped with a code that changes every day and cannot be traced back to you. Because it uses no cookies, it is not controlled by the analytics buttons.</p>
      <h2>Clinic chat</h2>
      <p>The website also provides a clinic chat service supplied through RTSTICS. The chat is an automated assistant that uses artificial intelligence. It is not a physiotherapist, and it cannot assess your condition or give medical advice. The cookie buttons control Google Analytics, Google Ads measurement and Datafast; they do not control information you send through chat. Avoid sharing sensitive medical details in chat and contact the clinic for an appropriate way to discuss your care.</p>
      <h2>Service providers</h2>
      <p>We use service providers to run the website: Vercel (hosting), Google (analytics, advertising measurement and call reports for calls made from advertisements), Datafast (analytics), Resend (email delivery for appointment requests), RTSTICS (visit counter and chat) and Juvonno (online booking). Some of them process information outside Canada, including in the United States, where it may be accessible to courts and authorities under local law.</p>
      <h2>Appointment requests</h2>
      <p>The appointment request form asks for your name and phone number, and optionally your email address, how the visit will be covered (for example MPI, WCB or extended health benefits), a preferred day or time, and a short message. We collect this only to contact you and arrange your appointment. It is sent to the clinic by email through our email delivery provider; the website itself does not keep a copy in a database. Please do not include details about your condition or medical history in the form. Those are collected by the clinic directly when you book or attend.</p>
      <p>The same short form also appears in a “Book with us” card on most pages, asking only for your name and phone number. If you close the card, your browser’s local storage remembers that for 7 days (30 days after you send a request) so it does not keep reappearing; this stores only a date, no identifier, and is never sent to us or anyone else. We count how often the card is shown, opened, minimised and closed, which of its links and buttons are used, and whether a request failed to send, through Google Analytics, under the same cookie choice described above: until you accept optional cookies, these are anonymous totals only. What you type into the card is never part of that count.</p>
      <p>Sending the form is your consent to our using those details to respond to you. We do not use them for marketing, we do not add you to a mailing list, and we never pass them to Google or any advertising service.</p>
      <h2>Phone calls from Google advertisements</h2>
      <p>Our Google advertisements can show a call button. When you call the clinic from an advertisement, Google connects the call through a forwarding number and gives the clinic a call report: your phone number and area code, when the call started, how long it lasted and whether it was answered. We use this only to see how many calls the advertising brings in. Tapping a phone number on this website only records that a tap happened; the website does not send your number to Google.</p>
      <h2>How long information is kept</h2>
      <ul>
        <li><strong>Google Analytics:</strong> visit and event information linked to a cookie or identifier is deleted by Google after 14 months. Aggregated, non-identifying totals are kept longer for year-over-year reporting.</li>
        <li><strong>Google Ads measurement:</strong> if you accept optional cookies after arriving from an advertisement, the advertising cookie expires after 90 days.</li>
        <li><strong>Your cookie choice:</strong> remembered in your browser for up to 180 days, or until you clear it.</li>
        <li><strong>Closing the “Book with us” card:</strong> remembered in your browser for 7 days (30 days after a request), or until you clear it.</li>
        <li><strong>Booking-step counts and the visit counter:</strong> these hold no identifying information. They are kept as totals for reporting.</li>
        <li><strong>Appointment requests:</strong> kept in the clinic’s email only as long as needed to respond and arrange your visit. Information that becomes part of your clinical record is kept by the clinic under the rules that apply to health records in Manitoba, not under this website notice.</li>
      </ul>
      <h2>How information is protected</h2>
      <p>The website is served over an encrypted connection. Access to the website’s analytics, advertising and hosting accounts is limited to the clinic and the people who maintain the website for it, and each service provider is used only for the purpose described in this notice.</p>
      <h2>Your rights</h2>
      <p>You can ask the clinic what personal information it holds about you, ask for a copy, ask for a correction, or withdraw your consent to optional analytics at any time using “Cookie settings” in the footer. Personal health information held by the clinic is protected by Manitoba’s Personal Health Information Act (PHIA). Other personal information collected through this website is handled in line with Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA).</p>
      <p>If you are not satisfied with how the clinic responds, you can complain to <a href="https://www.ombudsman.mb.ca/" target="_blank" rel="noopener noreferrer">Manitoba Ombudsman</a> about personal health information, or to the <a href="https://www.priv.gc.ca/" target="_blank" rel="noopener noreferrer">Office of the Privacy Commissioner of Canada</a> about other personal information.</p>
      <h2>Contacting the clinic</h2>
      <p>Contact the clinic for questions about personal information, clinical records, or appropriate ways to share health information, or to ask what information we hold about you, request a correction, or raise a privacy concern.</p>
      <p>Email <a href={`mailto:${COMPANY_CONTACT.EMAIL}`}>{COMPANY_CONTACT.EMAIL}</a> or call <a href={`tel:${COMPANY_CONTACT.PHONE}`}>{COMPANY_CONTACT.PHONE_DISPLAY}</a>.</p>
      <p className="text-sm text-gray-500">Last updated: December 9, 2026.</p>
      <p><Link href="/">Return to the website</Link></p>
    </div>
  </main>
}
