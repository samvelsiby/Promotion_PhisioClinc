# "Book with us" card (site-wide booking prompt)

Added 2026-12-09 on branch `booking-prompt`. Code: `components/BookingPrompt.tsx`, mounted in `app/layout.tsx`.

## What visitors see

- On every page except `/request-appointment`, `/book-online`, `/book`, `/privacy`, `/careers` and `/studio`.
- It appears 2.5 seconds after landing, or sooner if the visitor scrolls 30% of the page (cut from 9 seconds on 2026-12-09 at the owner's request). On a first visit it waits for the cookie choice, then appears right after it. Later pages in the same visit show the slim bar after 1.5 seconds.
- It opens with the form showing on every screen size (changed 2026-12-09 at the owner's request; it previously started as a slim bar on phones). Larger screens get a card in the bottom-left corner. Phones get a bottom sheet kept to about half the screen (49% on a 375×812 phone), with name and phone side by side and no auto-focus, so the keyboard does not pop up unasked.
- **Minimise (⌄)** shrinks it to a slim pill beside the chat button. Later pages in the same visit show only that pill.
- The form has two fields: name (`autocomplete="name"`) and phone (`autocomplete="tel"`, phone keypad), so browsers and phones can fill both in one tap. It also links to online booking and the phone number.
- **Close (✕ or Esc)**: the card stays hidden for 7 days. After a request is sent it stays hidden for 30 days.
- Requests go through the existing `/api/contact` (Resend email to the clinic). The email now ends with "Sent from: Book with us card on /page-path" so reception can see where each request came from.

## Checking it on your own phone

Once you close the card, that device hides it for 7 days, so it can look broken when you test. Open any page with `?booking-card=show` to clear that and show the card at once, for example https://www.promotionphysiotherapy.ca/?booking-card=show. GA counts these views with `prompt_trigger` = `test`, so they can be filtered out.

## Compliance

- **Cookies**: the card sets no cookies. Its close and "already shown" flags live in local and session storage, hold only a date or a 1, and are never sent anywhere. The privacy notice (`/privacy`) now discloses this and the measurement below. "Last updated" is now December 9, 2026.
- **Measurement** uses the existing Google tag under Consent Mode v2. Until a visitor accepts optional cookies, Google gets only cookieless, anonymous pings. Event parameters are fixed labels set in code, never anything the visitor typed. Nothing new goes to Google Ads: the only Ads conversions are the existing "Submit lead form" and "Book appointment".
- **Fine print on the card**: details go only to reception, please leave out medical details, optional cookies stay off unless accepted, plus links to the privacy notice and cookie settings.
- **College of Physiotherapists of Manitoba (CPM)**: the card makes no offer and uses no superlatives. The rating comes from `GOOGLE_RATING` in `lib/constants.ts`, so it must keep matching Google. The card does not ask anyone for a review. Under the College rules, **Ben or Lijo must approve this copy** before it goes live, because Rtstics prepared it.
- **Search penalties**: the card never covers the page on arrival and is small on phones. That keeps it outside Google's "intrusive interstitial" pattern, which matters for ad landing-page experience.

## Google Analytics events

| Event | When | Parameters |
|---|---|---|
| `booking_prompt_view` | The card appears | `prompt_trigger`: `delay`, `scroll` or `return` (shown again in the same visit) |
| `booking_prompt_expand` | A visitor taps to open the form | none |
| `booking_prompt_form_start` | First character typed or autofilled | none |
| `booking_prompt_close` | Closed with ✕ or Esc | `close_method`: `button` or `escape` |
| `booking_prompt_minimise` | Shrunk back to the slim bar with ⌄ | none |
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

These could not be set up from here, because the GA connection's login had expired on 2026-12-09.

## Tuning

The timings live as constants at the top of `BookingPrompt.tsx`: `DELAY_MS`, `SCROLL_SHARE`, `HIDE_AFTER_CLOSE_DAYS`, `HIDE_AFTER_REQUEST_DAYS` and `EXCLUDED`. Wait for a couple of weeks of data before changing them.
