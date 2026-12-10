# "Book with us" card (site-wide booking prompt)

Added 2026-12-09 on branch `booking-prompt`. Code: `components/BookingPrompt.tsx`, mounted in `app/layout.tsx`.

## What visitors see

- On every page except `/request-appointment`, `/book-online`, `/book`, `/privacy`, `/careers` and `/studio`.
- It appears 2.5 seconds after landing, or sooner if the visitor scrolls 30% of the page (cut from 9 seconds on 2026-12-09 at the owner's request). On a first visit it waits for the cookie choice, then appears right after it.
- It opens with the form showing on every screen size (changed 2026-12-09 at the owner's request; it previously started as a slim bar on phones). Larger screens get a card in the bottom-left corner. Phones get a bottom sheet kept to about half the screen (49% on a 375×812 phone), with name and phone side by side and no auto-focus, so the keyboard does not pop up unasked.
- **Close (✕ or Esc)** shrinks it to a slim "Request an appointment" bar (beside the chat button on phones). The bar stays at the bottom of every page for the rest of the visit, and tapping it opens the form again. There is no way to hide the bar completely (owner's choice, 2026-12-09).
- **Re-opens every 5 minutes**: once the visitor has been on the site 3 minutes, the form opens again 5 minutes after it was last closed. It waits while the tab is in the background or the visitor is typing in another form on the page.
- The form has two fields: name (`autocomplete="name"`) and phone (`autocomplete="tel"`, phone keypad), so browsers and phones can fill both in one tap. It also links to online booking and the phone number.
- **After a request is sent**, closing the card hides it completely for 30 days on that device.
- Requests go through the existing `/api/contact` (Resend email to the clinic). The email now ends with "Sent from: Book with us card on /page-path" so reception can see where each request came from.

## Checking it on your own phone

After you send a test request, that device hides the card for 30 days. Open any page with `?booking-card=show` to clear that and open the card at once, for example https://www.promotionphysiotherapy.ca/?booking-card=show. GA counts these views with `prompt_trigger` = `test`, so they can be filtered out.

## Compliance

- **Cookies**: the card sets no cookies. Its visit timings (first shown, last closed) live in session storage and go when the tab closes; the 30-day "request sent" date lives in local storage. Neither holds an identifier or is ever sent anywhere. The privacy notice (`/privacy`) now discloses this and the measurement below. "Last updated" is now December 9, 2026.
- **Measurement** uses the existing Google tag under Consent Mode v2. Until a visitor accepts optional cookies, Google gets only cookieless, anonymous pings. Event parameters are fixed labels set in code, never anything the visitor typed. Nothing new goes to Google Ads: the only Ads conversions are the existing "Submit lead form" and "Book appointment".
- **Fine print on the card**: details go only to reception, please leave out medical details, optional cookies stay off unless accepted, plus links to the privacy notice and cookie settings.
- **College of Physiotherapists of Manitoba (CPM)**: the card makes no offer and uses no superlatives. The rating comes from `GOOGLE_RATING` in `lib/constants.ts`, so it must keep matching Google. The card does not ask anyone for a review. Under the College rules, **Ben or Lijo must approve this copy** before it goes live, because Rtstics prepared it.
- **Search penalties**: on phones the open form covers about half the screen 2.5 seconds after arrival and re-opens every 5 minutes. Google treats pop-ups that cover content on phones as intrusive, which can hurt ad landing-page experience. Watch it in Google Ads; if it drops, raise `DELAY_MS` and `REOPEN_EVERY_MS` first.

## Google Analytics events

| Event | When | Parameters |
|---|---|---|
| `booking_prompt_view` | The card appears | `prompt_trigger`: `delay`, `scroll`, `return` (bar on a later page of the same visit), `reminder` (form re-opened after 5 minutes) or `test` |
| `booking_prompt_expand` | A visitor taps the bar to open the form | none |
| `booking_prompt_form_start` | First character typed or autofilled | none |
| `booking_prompt_close` | Form shrunk to the bar with ✕ or Esc | `close_method`: `button` or `escape` |
| `booking_prompt_reviews_click` | Google rating link opened | none |
| `booking_prompt_privacy_click` | "Privacy & cookies" link opened | none |
| `booking_prompt_cookie_settings` | "Cookie settings" opened | none |
| `booking_prompt_send_error` | Request could not be sent (server or network error) | none |
| `generate_lead` (existing) | Request sent from the card | `link_location`: `booking-prompt` |
| `booking_click` (existing) | "Book online" tapped in the card | `link_location`: `booking-prompt` |
| `phone_click` (existing) | Phone number tapped | `link_location`: `booking-prompt` |

Any `tel:` or booking link on the site can name its placement with `data-track-location="..."`; the banner's phone button uses it.

Event counts show up in GA4 under **Reports → Engagement → Events** within about a day of deploying. To split them by the parameters, register three **event-scoped custom dimensions** in GA4 (Admin → Custom definitions → Create custom dimension):

- `prompt_trigger`
- `close_method`
- `link_location` (skip it if it already exists)

Then build a funnel in **Explore → Funnel exploration**: `booking_prompt_view` → `booking_prompt_form_start` → `generate_lead` (filter `link_location = booking-prompt`). The close rate is `booking_prompt_close` ÷ `booking_prompt_view`.

All three were created on 2026-12-09 in GA4 property "Promotion physiothearpy" (stream G-ML36VHX4VF), event scope. They only fill in for data from that day on.

## Tuning

The timings live as constants at the top of `BookingPrompt.tsx`: `DELAY_MS`, `SCROLL_SHARE`, `MIN_VISIT_MS`, `REOPEN_EVERY_MS`, `HIDE_AFTER_REQUEST_DAYS` and `EXCLUDED`. Wait for a couple of weeks of data before changing them.
