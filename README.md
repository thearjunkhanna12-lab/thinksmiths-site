# ThinkSmiths

Main organisation site plus **ThinkSmiths Lab** at `/lab`, on one domain, one codebase, one design system.

Next.js 16 · React 19 · Tailwind v4 · TypeScript

---

## Running it

```bash
npm install
npm run dev
```

Then open http://localhost:3000

---

## Adding content — no code changes needed

Everything the site renders lives in `src/content/`. Append an object, the page picks it up.

| To add a…       | Edit                                  |
| --------------- | ------------------------------------- |
| Project         | `src/content/projects.ts`             |
| Workshop        | `src/content/workshops.ts`            |
| Team member     | `src/content/team.ts`                 |
| Partner / award | `src/content/partners.ts`             |
| Press item      | `src/content/press.ts`                |
| Testimonial     | `src/content/testimonials.ts`         |
| Impact stat     | `src/content/impact.ts`               |
| Photo / video   | `src/content/gallery.ts`              |
| Enquiry form    | `src/content/audiences.ts`            |
| Lab track       | `src/content/lab/tracks.ts`           |
| Lab module      | `src/content/lab/tracks.ts`           |
| Lab project     | `src/content/lab/projects.ts`         |
| Challenge       | `src/content/lab/challenges.ts`       |
| Resource        | `src/content/lab/challenges.ts`       |

Every shape is typed in `src/content/types.ts` — TypeScript will tell you if a field is missing.

---

## Environment variables

Copy `.env.example` to `.env.local` and fill it in. **Never commit `.env.local`.**

Without keys, the site runs fine — the donation page and Lab assistant show a clear
"not configured yet" state instead of breaking.

- `NEXT_PUBLIC_RAZORPAY_KEY_ID` — public by design, sent to the browser
- `RAZORPAY_KEY_SECRET` — **server only**, signs and verifies payments
- `GEMINI_API_KEY` — **server only**, free key from https://aistudio.google.com/apikey
- `RESEND_API_KEY` — **server only**, delivers enquiries to your inbox
- `NOTIFY_TO` — inbox enquiries go to; defaults to `Thinksmiths.catalyst@gmail.com`
- `NOTIFY_FROM` — sender address; `onboarding@resend.dev` works for testing

---

## Before you launch — required

These are flagged with `TODO(content)`, `TODO(legal)`, or `PLACEHOLDER` in the code.

1. **Keep impact figures documented.** `src/content/impact.ts` holds only the figures the
   product brief marks as safe to publish: one cohort of 40 students, the under ₹400 purifier
   target, and five build themes. Do not add the wider participant total until it is evidenced.
2. **Add the team and real quotes.** `team.ts` and `testimonials.ts` are empty on purpose.
   Their sections appear or fill in once there are real entries.
3. **Clear the workshop photos for publication.** `src/content/gallery.ts` now points at
   real WS 1 media in `/public/workshops/`. Several frames show identifiable students —
   confirm school or guardian consent for each before going public, and replace the
   generic alt text with accurate descriptions.
4. **Add a `RESEND_API_KEY`.** Without it, forms still succeed but **nothing is emailed** —
   submissions only land in `.data/*.jsonl`, which is wiped on Vercel. Free account at
   resend.com, 3,000 emails/month. Then verify `thinksmiths.org` as a sending domain so
   mail does not go to spam.
5. **Legal review.** `/privacy` and `/terms` are honest descriptions of what the code does,
   not lawyer-reviewed documents. India's DPDP Act 2023 has specific requirements for
   processing children's data.
6. **Tax and donation approval.** The site makes no tax-benefit claim. Get the current wording,
   receipt process and payment route approved by Muskaan Care Foundation before switching on
   payments.
7. **Razorpay KYC.** Test keys work immediately; live mode needs completed KYC on a
   registered entity.

---

## Setting up email — do this once

Enquiries are emailed by [Resend](https://resend.com). Five minutes, no card needed.

1. **Sign up at resend.com using `Thinksmiths.catalyst@gmail.com`.**
   This matters. Until a sending domain is verified, Resend's shared
   `onboarding@resend.dev` sender is only allowed to deliver to the address that
   owns the account. Sign up with any other address and enquiries will bounce.
2. **API Keys → Create API Key.** Name it anything, permission "Sending access".
   Copy the key — it starts `re_` and is shown only once.
3. **Create `.env.local`** in this folder (same level as `package.json`):
   ```
   RESEND_API_KEY=re_your_key_here
   ```
   `NOTIFY_TO` and `NOTIFY_FROM` already default correctly, so nothing else is needed.
4. **Restart the dev server.** Env vars are only read at boot.
5. **Test it.** Submit any form on /get-involved. The email should arrive within a
   few seconds. If it does not, check the terminal — a missing key logs
   `[notify] RESEND_API_KEY is not set`, and a rejected send logs
   `[notify] Resend rejected the send` with the reason.

### Later, optionally

Verifying `thinksmiths.org` in Resend (Domains → Add Domain, then add the DNS records
it gives you) lets you send *from* your own address and *to* anyone. You only need this
if you want to email donors or students directly — internal notifications work fine
without it.

---

## Where enquiries go

All three endpoints call `src/lib/notify.ts`, which does two things per submission:
emails your inbox, and appends a local `.data/*.jsonl` record as a fallback.

| Form | Email subject | Reply-to |
| --- | --- | --- |
| Get Involved | `[Schools] Priya Nair — Gurgaon` | the enquirer |
| Lab submission | `[Lab] Asha submitted Night lamp` | the student |
| Donation | `[Donation] ₹2,500 received` | — |

Hitting reply goes straight to the person who wrote in. A failed send never fails the
user's request or loses the submission — only a total failure (no email *and* no local
record) surfaces an error.

---

## Mira, kits and printed QR codes

- **Mira** (`/mira`, `/mira/build`) is a guided notebook. Its stages, questions and safety
  word list are in `src/content/mira.ts`; run `npm test` after changing them. Answers stay in the
  browser. There is no AI, account, score or leaderboard yet, and the pages say so.
- **Printed QR codes** must use the `/go/...` addresses in `next.config.ts` (`/go/book`,
  `/go/mira`, `/go/lab`, `/go/kit`, `/go/challenges`). Never rename one after printing; change
  its destination instead.
- **The Lab app** link is `labAppUrl` in `src/content/site.ts`. Change it to the lab subdomain
  when DNS is ready.

---

## Design system

Palette and typeface are taken directly from the existing ThinkSmiths Lab build so the
two products read as one:

| Token      | Hex       | Use                          |
| ---------- | --------- | ---------------------------- |
| `mist`     | `#F6F8F5` | page background              |
| `forge`    | `#13151C` | headings                     |
| `iron`     | `#2D3748` | strong body text             |
| `catalyst` | `#4EA14A` | accents, tints, progress     |
| `circuit`  | `#1E7D36` | solid fills, links, buttons  |
| `spark`    | `#F59E0B` | highlight                    |

Typeface is Inter. The dot field (`bg-grid`), 3px focus ring, and 44px minimum button
height all match the Lab exactly.

**Two deliberate deviations, both for accessibility:** solid fills and link text use
`circuit` rather than `catalyst`. White on catalyst is only 3.05:1, which fails WCAG AA
for normal text; white on circuit is 5.2:1. Catalyst still carries every tint, border,
and hover state, so the palette reads the same.

---

## Notes on decisions

- **Partners list only confirmed collaborators**, as text. Get approval before adding a logo.
  Press ships empty until there is real coverage.
- **Lab progress is browser-only.** No accounts, no sign-in, nothing leaves the device —
  which keeps a platform aimed at minors well clear of a lot of compliance burden. Swap
  `src/lib/progress.ts` for API calls if you later want cross-device sync.
- **The Lab assistant is grounded.** `/api/chat` builds an index of every track, module,
  project, challenge, and resource at load and sends it as the system prompt, with explicit
  instructions to admit uncertainty rather than invent, refuse mains-electricity guidance,
  and redirect to an adult for tools, chemicals, and heat.
- **The air purifier is a case study, not a Lab guide.** It lives at
  `/projects/low-cost-air-purifier` and makes no filtration or health claims.
- **`typedRoutes` is off** in `next.config.ts` while routes were being built out. Turn it
  back on for compile-time link checking.
