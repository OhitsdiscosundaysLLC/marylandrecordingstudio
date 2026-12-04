# Email (Resend) and backlink outreach

Set up 2026-11-30. This project has its own Resend key; it does not share or touch any other project's configuration.

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Variable | Status | Purpose |
|---|---|---|
| `RESEND_API_KEY` | Set (sensitive, Production + Preview) | This project's dedicated Resend key. Server-side only; never in the browser, repo or logs. |
| `ADMIN_NOTIFICATION_EMAIL` | Set: `ohitsdiscosundays@gmail.com` | The single inbox for every website notification **and** the Reply-To for outreach. Change it here only. |
| `EMAIL_FROM` | **Not set yet** | Set to `Maryland Recording Studio <hello@marylandrecordingstudio.com>` only after Resend shows the domain as **verified**. Until then: admin alerts use Resend's test sender (delivers only to the Resend account owner's address); customer emails and outreach are blocked. |
| `EMAIL_REPLY_TO` | Optional | Defaults to `ADMIN_NOTIFICATION_EMAIL`. |
| `RESEND_WEBHOOK_SECRET` | Set (sensitive). Resend webhook `d095e808…` → `https://www.marylandrecordingstudio.com/api/integrations/resend` | Signing secret; events: sent, delivered, delivery_delayed, bounced, complained, failed. |
| `SQUARE_WEBHOOK_SIGNATURE_KEY`, `SQUARE_WEBHOOK_URL` | Not set | Needed only when a Square webhook subscription is created (see below). |

Old names `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` are still read as fallbacks. All settings live in `api/_lib/email-config.js`.

## Domain verification (required before real sending)

Resend domain `marylandrecordingstudio.com` (region us-east-1) was created and is **not verified**. Add these 4 records at GoDaddy (DNS for marylandrecordingstudio.com):

| Type | Name | Value | Priority |
|---|---|---|---|
| TXT | `resend._domainkey` | the DKIM key shown in Resend → Domains (starts `p=MIGfMA0GCSq…`) | |
| MX | `send` | `feedback-smtp.us-east-1.amazonses.com` | 10 |
| TXT | `send` | `v=spf1 include:amazonses.com ~all` | |
| CNAME | `rsend` | `send.forge.rmta.net` | |

These are on the `send` / `resend._domainkey` / `rsend` sub-names, so they do not affect the existing root records (Google verification, DMARC). The domain's DMARC is `p=reject`, so mail from this domain is refused everywhere until DKIM verifies. After adding: Dashboard → Outreach → **Re-check domain**, then set `EMAIL_FROM` and redeploy.

Note: the root domain has no MX record, so `hello@marylandrecordingstudio.com` cannot receive mail. That's fine because every reply goes to `ADMIN_NOTIFICATION_EMAIL`.

## What sends email, and when

| Event | To | Status |
|---|---|---|
| Contact form enquiry | Admin | Live (deduplicated per message) |
| Contact form "we got your message" | Customer | Live once `EMAIL_FROM` is set. Says it is **not** a booking. |
| AI assistant lead / talk-to-a-person / session finder / project upload | Admin | Live |
| Review invitations, book-again reminders | Customer | Need `EMAIL_FROM` + Square token |
| Resend bounce / complaint / failure | Admin | Live once webhook is set |
| Square booking created/updated, payment created/updated | Admin | **Not active.** Code is ready (`/api/integrations/square`), but Square has no access token or webhook subscription for this site. Payments are reported exactly as Square states them; only `COMPLETED` is "paid". No customer confirmation is sent from Square events (Square sends its own). |
| Mixing orders / memberships | n/a | Bought through Square Online checkout; would arrive as `payment.*` events once the Square webhook exists. |

Every send is claimed once in `mrs.notifications` by a dedup key before sending, so retries never double-send.

## Outreach workflow (Dashboard → Outreach)

1. Tracker `mrs.outreach` was seeded from `docs/backlink-prospects.csv` + `docs/outreach-messages.md` (104 prospects, 30 high, 24 messages + 6 owner actions) via `scripts/outreach-seed.mjs` → `content/outreach-seed.json`. Insert-only, so nothing is overwritten.
2. Statuses: Researched → Ready for approval → Approved → Sent → Delivered → Replied / Follow-up required / Interested / Declined → Link published → Verified; Invalid contact (bounce); Rejected.
3. Sending rules enforced in the database (`mrs_outreach_claim`): approved only; real address; no unfilled `[brackets]`; never a second first-contact to the same address; max one follow-up; max 5 per batch; never to the admin inbox; blocked until the domain is verified.
4. Follow-up: "Draft follow-up" appears for sent rows (follow-up date = 8 days after sending). It must be approved again before it sends.
5. Delivery comes from Resend webhooks. Delivered = accepted by the receiving server, **not** read. Replies arrive in the admin inbox; mark them in the tracker.
6. Backlinks: paste the live URL → "Check live page for link". The server fetches the page and only marks **Verified** if it contains a link to marylandrecordingstudio.com, recording the rel attribute.

### First batch prepared for approval (none sent)

| # | Prospect | Address (published source) | Needs from owner |
|---|---|---|---|
| 23 | AACC Music Technology (Dr. Ian Wardenski) | iawardenski@aacc.edu (AACC catalog) | Approve |
| 2 | WYPR newsroom | newsgroup@wypr.org (wypr.org/contact-us, "Newsroom & News Tips") | Approve |
| 3 | WEAA 88.9 | weaa.web@gmail.com (weaa.org/contact-us, "General Inquiry") | Approve |
| 1 | WTMD local music | localmusic@wtmd.org | Artist, song, link, release date + artist permission |
| 4 | Baltimore Beat | music@baltimorebeat.com | Same as WTMD |

On hold: #15 MSAC Resource Bulletin (caitlin@mdartplace.org). It offers a free workshop that has not been scheduled. The other 18 messages have no published email; use their contact forms, or add an address in the tracker only once one is published.

## Test results (2026-11-30)
- Key loaded server-side; `GET /domains` and `/webhooks` OK. No key in the repo or built site (automated test).
- Test email to `ADMIN_NOTIFICATION_EMAIL`: accepted by Resend (test sender) twice.
- Real contact-form lead alert at 20:45 PT: Resend webhook recorded `email.sent` then `email.delivered`, and the log shows **delivered**. End-to-end tracking works.
- Outreach send attempt before domain verification: refused with `sender_not_verified` (correct). 0 of 104 prospects contacted.
- Unsigned calls to both webhooks: refused.
- DKIM record `resend._domainkey`: not yet in DNS (NXDOMAIN at 23:45 PT), so the domain is still unverified.
