# Crest Academy — website

A one-page Next.js site built to do one thing: **turn visitors into qualified WhatsApp enquiries.**

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

Deploy: push to GitHub and import into [Vercel](https://vercel.com) (free tier is fine). Connect your domain there.

## Where to edit things

| What | File |
|---|---|
| WhatsApp number, phones, address, hours, rating | `src/lib/site.ts` → `site` |
| Programs, faculty, reviews, FAQs | `src/lib/site.ts` |
| Photos | `src/assets/photos/` — replace a file **with the same name** and it updates everywhere |
| Logo | `src/components/Logo.tsx` (a vector re-draw of the signboard logo — swap in the official file when you have it) |
| Social share image | `public/og.jpg` (1200×630) |

Search the code for `TODO` to see everything that still needs a real value.

## How the lead funnel works

1. **Hero + bottom form** asks: parent/student, name, class, goal (Boards/JEE/NEET/Foundation), subjects, and (optionally) timing and school.
2. On submit it opens WhatsApp with a **structured message** already typed, for example:
   ```
   Hi Crest Academy! I'd like to book a *free demo class*.
   • I am the: Parent
   • Student's name: Riya Sharma
   • Class: Class 11
   • Goal: NEET
   • Subjects: Physics, Biology
   Please share batch timings and fees.
   ```
   You know exactly who they are before replying, so you can answer fast and personally.
3. Every program card has its own pre-filled WhatsApp button ("Get timings & fees").
4. On mobile, a sticky **Call | WhatsApp** bar appears after the first scroll. On desktop, a floating WhatsApp bubble appears.
5. Every WhatsApp or call click fires a `whatsapp_lead` event (GA4 / Google Tag Manager / Meta Pixel, whichever is installed). See `src/lib/whatsapp.ts`.

### Tips to keep lead quality high
- Use **WhatsApp Business** with a greeting message, quick replies for fees and timings, and labels (New lead / Demo booked / Joined).
- Reply within 15 minutes during working hours. Speed is the biggest factor in whether an enquiry converts.
- Put the site link on your Google Business Profile (it currently has **no website**) and in your Instagram bio.

## SEO included
- Title and description targeting "Physics / Chemistry / NEET / JEE coaching Munirka".
- `LocalBusiness` + `EducationalOrganization` structured data with your 5.0★ (259 reviews) rating, address, geo and hours.
- `FAQPage` structured data, so FAQs can show directly in Google results.
