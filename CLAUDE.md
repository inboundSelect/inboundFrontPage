# InboundSelect marketing site — conventions

Public marketing site for **InboundSelect**, the platform insurance agencies run their
inbound calls on. React 19 + Vite (JSX, no TypeScript), Express for the lead endpoint.

---

## Voice — this matters more than the code

The audience is agency owners and licensed insurance agents. They are not technical.
**Write the way you would explain it to them out loud.**

Banned from anything a visitor reads:

| Don't write | Write instead |
|---|---|
| routing, route a call, SelectRoute™ | the call reaches / goes to the right agent |
| infrastructure, the pipes, platform layer | the system your agency runs on |
| wallet | account balance |
| queue, in the queue | in line, next in line, your call flow |
| IMO | agency |
| CRM, metadata, eligibility criteria | (say the actual thing in plain words) |
| tenant, subprocessor, telephony | agency, the companies we use, phone service |
| seat | agent |
| Lead Marketplace, the marketplace, Voicemail Leads | Callback Requests (see the renames below) |

There is a check for this — run it before you ship copy:

```bash
grep -rniE "routing|routed|infrastructure|wallet|queue|\bIMO\b|\bCRM\b|metadata|eligibility|SelectRoute|telephony|\bseat|tenant" client/src --include="*.jsx" | grep -v "/legal/"
```

Only `ROUTES` / `ROUTE_ALIASES` (URL identifiers in code) and the legal documents may match.

---

## Three hard content rules

1. **No invented figures.** Never put a revenue number, call count, percentage lift or
   customer statistic on the site — we have not earned any of them. Illustrations may
   show the *shape* of a screen (a bar with no value, a listing with no price) and must
   say so in a caption. Real, published rates (the plan prices, the 25% Callback Requests
   share, the 15-second rule) are fine because they are things we actually charge.

2. **No unearned trust badges.** We are not SOC 2 / ISO 27001 / HIPAA / PCI certified.
   `/trust` says so in as many words. Never add a certification logo, and never soften
   that paragraph.

3. **Never claim per-call advertising attribution.** A phone call does not arrive
   carrying the advert that produced it: the call path records no campaign id, so
   nothing in the product can point at one call and name the campaign behind it. Ad
   spend and call results *sitting on one screen* is true and is what `/for-agencies`
   says. "Every call is matched back to the campaign" is not, and was on this site for
   months. There is also **no Google advertising connection** — only Meta — so no page
   and no illustration may show one.

---

## Prices live in exactly one file

`client/src/lib/site.js` holds every amount, and it takes them from the product's own
**billing catalog** (`subscription_plans`), which is what customers are actually
charged. The two migrations that set today's card are
`backend/database/migrations/175_launch_price_card.sql` (plan, agents, White Label) and
`182_call_toll_model.sql` (the per-call toll). **No component may contain a dollar
amount** — interpolate `PLANS`, `ADD_ONS`, `AGENT_BAND`, `CALL_FEE` and friends instead.
`AGENT_BAND` is spelled that way on purpose: the obvious name trips the banned-word
check above.

The site has twice advertised a price list the product had stopped charging — most
recently in September 2026, when it was still selling $599 plans, a 250-call monthly
allowance, 50c overage calls, yearly billing and a $149 managed phone service, none of
which existed any more. That is what this rule exists to prevent. **When a migration
moves a price, this file moves with it.**

What is true as of 11 September 2026, and the traps behind each:

- **One plan.** Agency $499/mo, or $699/mo with your own branding (that second price is
  the plan plus the $200 White Label add-on, which is how the product bills it).
  Enterprise still exists in the catalog but is `purchasable = FALSE` — **withdrawn from
  sale, and nothing here may advertise it.**
- **Monthly only.** Annual was withdrawn (migration 179) and no door in the product can
  start an annual subscription. Never put a yearly price or a billing-period switch back.
- **No included calls.** There is no allowance. Every call that stays connected 15
  seconds costs $2.50, settled at $100 or on a Monday.
- **Agents: 10 included, then $15 each to 50, then free.** Not a flat per-agent rate.
- **Bring-your-own phone service is the only mode** (migration 172 retired the managed
  offer). We charge nothing for numbers and are never in the middle of that bill.
- **The card is taken at signup and charged on approval** (migration 180). The site must
  never say an agency can build everything before paying — that stopped being true.

---

## Structure

```
client/src/
├── App.jsx              # history-API router; page → real URL, no router library
├── main.jsx             # scroll-reveal + broken-image guard
├── index.css            # the entire design system — one file, tokens at the top
├── lib/
│   ├── site.js          # company details, nav, ROUTES, and all prices
│   ├── icons.jsx        # inline SVG icon set — no icon package
│   └── leads.js         # the only place that knows the form endpoint
├── components/          # shared pieces (header, footer, modal, lede, faq, cta)
│   └── legal/           # compliance-reviewed documents — see below
└── pages/               # one file per page
```

## Styling

- **Global CSS classes only**, all in `client/src/index.css`. No Tailwind, no CSS
  modules, no styled-components.
- **The system is flat** (owner decision, Aug 2026: "no glare or shadow — it feels
  like an AI-generated website"). No drop shadows, no glows, no frosted glass, and
  **no multi-colour gradient ramps of any kind** — that includes gradient-clipped
  headline text, gradient border rings and gradient-filled chart bars, which are
  opaque and so survive a "fades to transparent" test but still read as lit.
  Definition comes from hairline borders and flat surface tints. The `--e-*`
  elevation tokens are kept as `0 0 0 0 transparent` no-ops so old compositions
  don't break — never give them real values. A `box-shadow` is allowed only with
  zero blur and zero spread, as a drawn rule (e.g. `inset 0 2px 0`). Gradients are
  allowed only as flat drawing tools with repeated identical colour stops (hairline
  rules, measure bars, hatching) or as the two content veils (the fade that hides
  dummy data in the product illustration, and the header veil below).
- **Never hardcode a colour, size or spacing value.** Everything is a token in `:root`.
  Colour steps have jobs: `--blue-500` is graphics only (it fails contrast for text),
  `--blue-600` is actions, `--blue-700` is links and emphasis text.
- Green (`--positive`) means success or included. It is never decorative.
- Inline `style` is acceptable only for a one-off geometric value (a bar width, an
  illustration offset). Anything reusable becomes a class.
- Sizing uses `clamp()`. Breakpoints: 1040, 1000, 940, 900, 620, 600, 560.

## Motion

Add `reveal` (plus `d1`–`d4` to stagger) to fade a block in on scroll. The hidden state
is scoped under `.js-reveal`, so content stays visible with JavaScript off, and
`prefers-reduced-motion` disables it. Don't add animation libraries.

---

## Callback Requests — the renames, and what the exchange actually is

The exchange was called the Lead Marketplace until September 2026. The product renamed it
**Voicemail Leads** everywhere, down to the database (migration 185), and narrowed it at
the same time. On 14 September 2026 it was renamed again, to **Callback Requests** — the
name the product's own review sheet uses — again down to the database (migration 192).
Never write either old name. Four things about it are load-bearing on this site:

- **Every listing is a voice message.** A missed call where nobody left one cannot be
  listed — the rule is enforced in four separate places in the product, including a
  database trigger. Never write copy offering "leads with or without a message", and
  never draw a listing card without one.
- **An agent can play the message before buying.** The phone number is the only thing
  held back until purchase. This is the strongest true thing on that page; use it.
- **It is internal to one agency.** An agency sells its own missed calls to its own
  agents. Nothing crosses between agencies — the Terms say so in as many words, so the
  marketing pages must not imply a platform-wide pool.
- **Age decides the price.** The agency sets a price per product for each of three
  brackets (0–7, 8–30, 30–90 days) and a listing moves onto the next bracket's price by
  itself. At 90 days it comes off the board.

The page lives at `/callback-requests`, its route key is `leads`, and **`/marketplace` and
`/voicemail-leads` are kept as aliases** in `ROUTE_ALIASES` and in `vercel.json` so older
links survive.

---

## Things that will break if you touch them

- **Legal documents** (`components/legal/`) are compliance-reviewed and are **copies of
  the dashboard app's** (`frontend/src/components/Legal/`), which is where they are
  reviewed and edited. Restyle the wrapper, never edit the words. When the dashboard's
  change, re-port them rather than rewriting: the only differences that belong here are
  the wrapper (no `LegalLayout`, no `react-router-dom`), `<Link>` becoming a
  `legal__link` button that calls `onNavigate`, and `legal-caps` → `legal__caps`. A
  word-level diff of the two files should show nothing else. `legalMeta.js` holds the
  entity name, address and dates.
- **Legal URLs** — `/privacy-policy`, `/terms-of-service`, `/data-deletion` are linked
  directly from Google's OAuth consent screen and Meta's app review. They must resolve on
  a cold request, which is why they are listed in `vercel.json`. **Add any new page to
  that route list too**, or it 404s on refresh.
- **`sitemap.xml` is generated, not written.** The plugin in `vite.config.js` builds it
  from `ROUTES` at build time, so adding a page there is all it takes — never hand-edit a
  sitemap into `public/`, it only drifts. `ROUTE_ALIASES` is left out on purpose: those
  paths render the same page at an older URL, and listing them asks Google to index one
  page several times. For the same reason `App.jsx` resolves each page's
  `<link rel="canonical">` through `ROUTES`, so an alias points at its real URL. A
  canonical tag outranks a sitemap entry, so **if you add a page, it needs both** — and
  `SITE_ORIGIN` in `lib/site.js` is the only place the public origin is spelled out.
- **`PAGE_META` in `App.jsx` carries a title *and* a description for every page.** A page
  missing from it silently falls back to the home page's, which is the bug this replaced:
  index.html has one description, written for `/`, and all ten pages were serving it. Keep
  descriptions unique, around 150 characters, and free of dollar amounts — prices belong
  in `lib/site.js`. The structured data in `index.html` is site-wide and stays static; it
  must contain only facts we can stand behind (no ratings, no customer counts).
- **The `#root` fallback in `index.html`** is what a reviewer or crawler sees with
  scripts blocked. Keep it meaningful.
- **`.site-header::before` is the veil** — near-opaque white (no blur; the flat rule
  above) that hides the page showing through the strip above and beside the floating
  bar. It works because `.site-header` has no background of its own and its `z-index`
  makes a stacking context, so the veil (`z-index: -1`) can sit behind the bar but
  above the page. Give the header itself a background and you cover it. Its
  `mask-image` stops are **percentages on purpose** — the header is shorter when
  scrolled and shorter again on a phone, and the fade has to finish at the bar's bottom
  edge at every height, or content below goes washed out.
- **The brand lockup mirrors the dashboard app's logo section exactly** (owner
  decision, Aug 2026 — this replaced the older rule that the lockup stay a single
  image). `components/Brand.jsx` reproduces what the dashboard sidebar and auth pages
  render: `public/assets/brand-mark.svg` (a byte-for-byte copy of the dashboard's
  `inbound_logo.svg` — renamed because this folder already holds a *different*
  `Inbound_Logo.svg` and the filesystem is case-insensitive) whose tallest chart bar
  doubles as the "I", then the text "nbound" (Signal Blue, Sora 600) + "Select"
  (ink, Sora 700) with the slogan beneath, merged onto the bar with a -3px pull.
  If the dashboard's logo changes, change `Brand.jsx` to match, never the other way
  round. Everything scales from `--brand-size` (the mark's height). The old
  `inboundselect-lockup.svg` is kept only for anything that hotlinks it; the icon-only
  `inboundselect-mark.png` is still the favicon and touch icon.

## Backend

The only endpoint is `POST /api/waitlist` (`server.js`, nodemailer over SMTP). Every form
goes through `lib/leads.js`. Don't add routes without updating `server.js`.

## Linking to the product

This site is marketing only — signing up and signing in happen in the **dashboard app**
(`frontend/` in the parent repo), deployed separately at `app.inboundselect.com`. Those
links live in `APP_LINKS` in `lib/site.js`; override the origin with `VITE_APP_URL`.

`/register` is the **agency application**, and only that. It stopped being a plan picker in
September 2026 — there is one plan, so the first step states it and offers the one real
choice (your own branding, yes or no). **An agent cannot start an account there:** agents
are registered through an agency's invite link, which carries `?ref=` and skips that step,
and this site never issues those links. Do not append a role or plan parameter — the flow
reads none. Someone who already has an account reaches the login screen from the link on
that page.

⚠️ **Known, and a deliberate owner decision (Sept 2026):** the header Sign Up button and
the `/for-agents` calls to action still point at `/register`, so an agent who clicks them
lands in an agency application. Raised and kept as is. If you are asked to fix it, the fix
is the CTA, not the link — there is no agent self-signup to point at.

The header's Sign Up appears twice — a button on wide screens (`.site-header__signup`) and
an item inside the collapsed menu (`.site-nav__signup`) — with exactly one shown at a time.
If you add a header action, check both, or it goes missing on mobile.
