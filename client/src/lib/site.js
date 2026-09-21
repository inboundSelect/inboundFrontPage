/* Single source of truth for anything that appears in more than one place:
 * navigation, company details, and — most importantly — prices.
 *
 * PRICES: taken from the billing catalog itself (`subscription_plans`), which
 * is what the product actually charges. The launch price card is migration
 * 175 (`database/migrations/175_launch_price_card.sql`) and the per-call toll
 * is migration 182 (`182_call_toll_model.sql`, applied 2026-09-05). If a price
 * changes there, change it here and nowhere else — no component may hardcode a
 * dollar amount.
 *
 * Last reconciled against the catalog: 11 September 2026.
 */

export const COMPANY = {
  name: 'InboundSelect',
  legalEntity: 'INBOUND SELECT LLC',
  tagline: 'Connect With Qualified Leads',
  email: 'support@inboundselect.com',
  phone: '(727) 248-2830',
  address: '1520 Old Mill Rd, East Lansing, MI 48823',
  founded: 2026,
};

/* Where this marketing site is served. The canonical origin for every public URL:
 * it is what the sitemap lists, what each page's <link rel="canonical"> points at,
 * and what robots.txt advertises. No trailing slash. */
export const SITE_ORIGIN = 'https://inboundselect.com';

/* Pages that have a real, shareable URL. */
export const ROUTES = {
  home: '/',
  agencies: '/for-agencies',
  agents: '/for-agents',
  leads: '/callback-requests',
  pricing: '/pricing',
  trust: '/trust',
  contact: '/contact',
  privacy: '/privacy-policy',
  terms: '/terms-of-service',
  'data-deletion': '/data-deletion',
};

/* Extra inbound URLs that should resolve to a page (legal docs are linked
 * directly from Google's and Meta's review screens, so their older paths
 * must keep working). `/marketplace` and `/voicemail-leads` are here for the
 * same reason: they were the exchange's public address before each of its two
 * renames in September 2026 (to Voicemail Leads, then to Callback Requests),
 * and anything already pointing at either must not break. */
export const ROUTE_ALIASES = {
  '/privacy': 'privacy',
  '/terms': 'terms',
  '/data-deletion-instructions': 'data-deletion',
  '/security': 'trust',
  '/marketplace': 'leads',
  '/voicemail-leads': 'leads',
};

export const NAV_LINKS = [
  { page: 'agencies', label: 'For Agencies' },
  { page: 'agents', label: 'For Agents' },
  { page: 'leads', label: 'Callback Requests' },
  { page: 'pricing', label: 'Pricing' },
  { page: 'trust', label: 'Trust & Safety' },
  { page: 'contact', label: 'Contact' },
];

/* ── The product itself ────────────────────────────────────────────────────
 * This site is marketing only; signing up and signing in happen in the
 * dashboard app, which is deployed separately. `app.inboundselect.com` is the
 * canonical origin — it is the fallback the backend itself uses in
 * `backend/src/utils/resolveFrontendOrigin.js`, and what `FRONTEND_URL` is set
 * to in production. Override with VITE_APP_URL when pointing at a preview
 * deployment or a local dashboard.
 *
 * `/register` is the AGENCY application. It stopped being a plan picker in
 * September 2026 — the platform sells one plan, so the first step states it
 * and offers the one real choice (your own branding, yes or no). An agent
 * cannot start an account here: agents are registered through an agency's
 * invite link, which carries `?ref=` and skips that step. This site never
 * issues those links, and appends no role or plan parameter of its own,
 * because the flow reads none. Anyone who already has an account reaches the
 * login screen from the link on that page. */
/* `import.meta.env?` — the optional chain is load-bearing. vite.config.js imports this
 * file to build the sitemap from ROUTES, and there it runs in plain Node, where
 * `import.meta` exists but has no `.env`. Without the `?` that read throws and the whole
 * build dies. Keep it on every import.meta.env access in this file. */
const APP_ORIGIN = (import.meta.env?.VITE_APP_URL || 'https://app.inboundselect.com')
  .replace(/\/+$/, '');

export const APP_LINKS = {
  register: `${APP_ORIGIN}/register`,
  login: `${APP_ORIGIN}/login`,
};

/* ── Pricing ───────────────────────────────────────────────────────────────
 * Two choices, one difference — the same card the product's own signup screen
 * draws from the catalog. There is no second tier: Enterprise was withdrawn
 * from sale (migration 175 sets `purchasable = FALSE`) and nothing on this
 * site may advertise it. Everything is monthly; annual was withdrawn in
 * migration 179 and no part of the system can start an annual subscription. */

/* What an agency pays for headcount. `included` is where charging starts and
 * `cap` is where it stops — above the cap agents are free, so `ceiling` is the
 * most anyone can ever pay for agents (40 chargeable agents at the per-agent
 * price). All four are catalog facts: included_seats, billable_seat_cap and
 * per_seat_cents on the Agency plan row. Declared before PLANS because the
 * plan card reads it — the agent band is quoted in four places and must not be
 * able to disagree with itself. */
export const AGENT_BAND = {
  included: 10,
  cap: 50,
  price: '$15',
  ceiling: '$600',
};

export const PLANS = [
  {
    key: 'agency',
    name: 'Agency',
    pitch: 'Everything the platform does, for an agency running its own calls.',
    monthly: '$499',
    featured: true,
    badge: 'Most agencies start here',
    includes: [
      {
        strong: `${AGENT_BAND.included} agents included`,
        text: `— ${AGENT_BAND.price} more per agent after that, and nothing at all past ${AGENT_BAND.cap}.`,
      },
      { strong: 'You set what your agents pay', text: 'for their monthly amount and for each call. It goes to you.' },
      { strong: 'Sell the voicemails nobody got back to', text: 'as Callback Requests, at your price.' },
      { strong: 'Every call recorded and itemised', text: '— what it was, who took it, and what it cost.' },
    ],
    cta: 'Book a Demo',
  },
  {
    key: 'agency_white_label',
    name: 'Agency + your own brand',
    pitch: 'The same platform, carrying your name instead of ours.',
    monthly: '$699',
    /* No badge. `.plan__badge` is the featured card's blue flag, and a second
       one competes with it rather than adding anything — the price and the
       name already say what this card is. */
    includes: [
      { strong: 'Everything in the Agency plan', text: '— nothing is held back or cut down.' },
      { strong: 'Your name, your colours, your own web address', text: ', so agents only ever see your brand.' },
      { strong: 'Live within 24 hours', text: 'of your completed setup form coming back to us.' },
      { strong: 'A named contact on our side', text: 'for setup and anything that comes up after.' },
    ],
    cta: 'Talk to Our Team',
  },
];

/* How a Callback Requests sale is split. Quoted on several pages, so it is
 * defined once here. (Declared before ADD_ONS because ADD_ONS reads it.) */
export const LEADS_SPLIT = { agency: '75%', platform: '25%' };

/* The per-call fee, and the one duration rule that decides whether a call is
 * counted at all. There is no monthly block of included calls — that model was
 * retired with migration 182. */
export const CALL_FEE = '$2.50';
export const BILLABLE_SECONDS = 15;

/* Connected calls are not charged one at a time. They gather and settle when
 * they reach this amount, or on a Monday, whichever comes first. */
export const CALL_FEE_TRIGGER = '$100';

export const ADD_ONS = [
  {
    name: 'Connected calls',
    price: `${CALL_FEE} each`,
    note: `Every call that stays connected for at least ${BILLABLE_SECONDS} seconds. Anything shorter is never counted and never charged. There is no monthly block of free calls — each connected call is ${CALL_FEE}, and they are collected up and charged when they reach ${CALL_FEE_TRIGGER}, or on a Monday, whichever comes first.`,
  },
  {
    name: 'Extra agents',
    price: `${AGENT_BAND.price} each / month`,
    note: `After the ${AGENT_BAND.included} that are included. Agents ${AGENT_BAND.included + 1} to ${AGENT_BAND.cap} are ${AGENT_BAND.price} a month each, and from the ${AGENT_BAND.cap + 1}st they cost nothing — so what you pay for agents stops going up at ${AGENT_BAND.ceiling} a month however large you get.`,
  },
  {
    name: 'Your own branding',
    price: '$200 / month',
    note: 'Added to the Agency plan, which is how the $699 price above is made up. Your name, your colours and your own web address. Already on the Agency plan? Add it whenever you like.',
  },
  {
    name: 'Callback Requests sales',
    price: `We keep ${LEADS_SPLIT.platform}`,
    note: `When one of your listed voicemails sells, your agency keeps ${LEADS_SPLIT.agency} of the sale price and we keep ${LEADS_SPLIT.platform}. Nothing is charged if nothing sells.`,
  },
];
