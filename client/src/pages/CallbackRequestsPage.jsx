import Lede from '../components/Lede';
import Faq from '../components/Faq';
import CtaBand from '../components/CtaBand';
import { LEADS_SPLIT } from '../lib/site';
import {
  IconArrowRight, IconLock, IconTag, IconEye, IconCheck, IconClock,
  IconBuilding, IconUser, IconRefresh, IconPlay,
} from '../lib/icons';

/* Callback Requests — renamed from "Lead Marketplace" to "Voicemail Leads" in
 * September 2026 and narrowed at the same time, then renamed again to match the
 * product's own "Callback Requests" wording. A listing is a voice
 * message, and a call where nobody left one cannot be listed at all. That rule
 * is enforced in four separate places in the product, so this page may state it
 * flatly.
 *
 * The preview board shows the shape of a listing, not a price list. Prices are
 * set by each agency, so any number here would be one we invented.
 *
 * The ages are the product's own three brackets, in the product's own words. */

const SAMPLE = [
  { state: 'TX', product: 'Final expense', age: '0–7 days', length: '0:24' },
  { state: 'FL', product: 'Medicare', age: '0–7 days', length: '0:41' },
  { state: 'OH', product: 'Final expense', age: '8–30 days', length: '0:18' },
  { state: 'GA', product: 'Life', age: '8–30 days', length: '0:33' },
  { state: 'NC', product: 'Medicare', age: '0–7 days', length: '1:02' },
  { state: 'AZ', product: 'Final expense', age: '30–90 days', length: '0:27' },
];

const FILTERS = ['All products', 'Final expense', 'Medicare', 'Life'];

const HOW = [
  {
    Icon: IconBuilding,
    title: 'Somebody rang and left a message',
    text: 'Nobody was free to take the call, so the caller left a voice message. That message is the lead. The agency puts it up at the price it set, and it appears on the board straight away.',
  },
  {
    Icon: IconPlay,
    title: 'Agents listen before they buy',
    text: 'You play the message first. You hear what they want, how they sound and how serious they are, before you spend anything — along with the state, the product and how long ago they rang.',
  },
  {
    Icon: IconUser,
    title: 'The number appears on purchase',
    text: 'The moment an agent buys, the phone number is released and they can ring back straight away. Every purchase is dated and listed for both sides.',
  },
];

const FAQS = [
  {
    q: 'Who is allowed to use it?',
    a: 'Only agents inside the agency that listed the lead. An agency sells its own missed calls to its own agents — nothing crosses from one agency to another, and there is no way to see any of it without an account.',
  },
  {
    q: 'What can I see before I buy?',
    a: 'The voice message itself — you can play it in full. Along with it, the state, the product and which age bracket the lead falls in. The phone number is the only thing held back until the purchase goes through.',
  },
  {
    q: 'Is every lead a voicemail?',
    a: 'Yes, every single one. A missed call where nobody left a message is never listed, and cannot be. If there is no voice to listen to, there is nothing to sell.',
  },
  {
    q: 'Who sets the prices?',
    a: 'The agency that listed the lead, one price per product for each age bracket. We do not add anything on top of what they asked for — the price you see is the price you pay.',
  },
  {
    q: 'Does the price change as a lead gets older?',
    a: 'It follows whatever the agency set for that bracket. A lead that crosses from 0–7 days into 8–30 moves onto the 8–30 price by itself, so the board is always showing today\'s price rather than the price it was listed at.',
  },
  {
    q: 'How old can a lead be?',
    a: 'Ninety days, and then it comes off the board. Past that we do not think it is ours to sell, whatever anyone would pay for it.',
  },
  {
    q: 'Can I buy more than one at a time?',
    a: 'Yes. Pick them off one by one, or select several and buy them together. Either way each purchase is listed separately in your history.',
  },
  {
    q: 'What if I cannot reach the person?',
    a: 'Purchases are final, and nobody can promise that someone will pick up. That is exactly why you can hear the message and see how old it is before you commit — listen to it properly first.',
  },
  {
    q: 'As an agency, what do we make on a sale?',
    a: `Your agency keeps ${LEADS_SPLIT.agency} of whatever you listed it for and we keep ${LEADS_SPLIT.platform}. If a lead never sells, nothing is charged at all.`,
  },
];

function CallbackRequestsPage({ onNavigate, onOpenModal }) {
  return (
    <>
      <section className="pagehero">
        <div className="shell">
          <p className="eyebrow eyebrow--center">Members only</p>
          <h1 className="pagehero__title">
            They rang, and they left a message. <em>Somebody should hear it.</em>
          </h1>
          <p className="pagehero__text">
            When nobody is free, the caller leaves a voice message — and most agencies never
            get back to it. Here, an agency puts that message up at a price it sets, and its
            agents can listen to it before deciding to buy.
          </p>
          <div className="btn-row pagehero__actions">
            <button className="btn btn--primary btn--lg" onClick={() => onOpenModal('agent')}>
              Get Agent Access
              <IconArrowRight size={17} />
            </button>
            <button className="btn btn--ghost btn--lg" onClick={() => onOpenModal('agency')}>
              List as an agency
            </button>
          </div>
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────────────────── */}
      <section className="section section--tight">
        <div className="shell">
          <Lede
            eyebrow="How it works"
            title="Listed, listened to, bought"
            text="Three steps, and no negotiating with anyone in between."
          />
          <div className="grid grid--3 mt-xl">
            {HOW.map((c, i) => (
              <article key={c.title} className={`card card--hover reveal d${i + 1}`}>
                <span className="card__icon"><c.Icon size={20} /></span>
                <h3 className="card__title">{c.title}</h3>
                <p className="card__text">{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Preview board ──────────────────────────────────────────────── */}
      <section className="section section--tint">
        <div className="shell">
          <Lede
            eyebrow="A look inside"
            title="What agents see when they open it"
            text="Filter by product, by the states you are licensed in, and by how long ago the call came in. Every card has a message on it you can play. Prices are whatever the listing agency asked for."
          />

          <div className="board mt-xl reveal">
            <div className="board__bar" aria-hidden="true">
              {FILTERS.map((f, i) => (
                <span key={f} className={`board__chip${i === 0 ? ' board__chip--on' : ''}`}>{f}</span>
              ))}
            </div>

            <div className="board__grid" aria-hidden="true">
              {SAMPLE.map((l, i) => (
                <article key={i} className="lead">
                  <div className="lead__top">
                    <span className="lead__state">{l.state}</span>
                    <span className="lead__product">{l.product}</span>
                  </div>
                  <div className="lead__meta">
                    <span>
                      <span className="lead__meta-k">Rang</span>
                      <span className="lead__meta-v">{l.age} ago</span>
                    </span>
                    <span>
                      <span className="lead__meta-k">Message</span>
                      <span className="lead__meta-v">{l.length}</span>
                    </span>
                  </div>
                  <div className="lead__foot">
                    <span className="lead__price">Price set by the agency</span>
                    <span className="btn btn--ghost btn--sm">Buy</span>
                  </div>
                </article>
              ))}
            </div>

            <div className="board__veil">
              <div className="board__veil-card">
                <span className="board__veil-ic"><IconLock size={21} /></span>
                <h3 className="card__title" style={{ marginBottom: 0 }}>Open to members only</h3>
                <p className="card__text">
                  Callback Requests is only available to agencies and agents on
                  InboundSelect. This is a layout preview — the listings above are
                  examples, not real leads.
                </p>
                <div className="btn-row btn-row--center">
                  <button className="btn btn--primary btn--sm" onClick={() => onOpenModal('agent')}>
                    Get access
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Both sides ─────────────────────────────────────────────────── */}
      <section className="section">
        <div className="shell">
          <Lede
            eyebrow="Both sides win"
            title="Good for the agency that listed it. Good for the agent who takes it."
          />

          <div className="whoc mt-xl">
            <span className="whoc__reg whoc__reg--tl" aria-hidden="true" />
            <span className="whoc__reg whoc__reg--tr" aria-hidden="true" />
            <span className="whoc__reg whoc__reg--bl" aria-hidden="true" />
            <span className="whoc__reg whoc__reg--br" aria-hidden="true" />

            <article className="whoc__half whoc__half--agency reveal d1">
              <div className="whoc__rule" aria-hidden="true" />
              <header className="whoc__head">
                <span className="whoc__ic"><IconBuilding size={18} /></span>
                <p className="whoc__tag">If you are an agency</p>
              </header>
              <h3 className="whoc__title">Earn from the messages nobody returned.</h3>
              <div className="whoc__checks">
                {[
                  'Set your own price, per product, for each age bracket',
                  'Listings move onto the next bracket’s price on their own as they age',
                  `Keep ${LEADS_SPLIT.agency} of every sale`,
                  'Take anything back off the board whenever you want',
                  'Nothing sells, nothing is charged',
                ].map((t) => (
                  <p key={t} className="whoc__row">
                    <span className="whoc__mark"><IconCheck size={13} /></span>
                    <span>{t}</span>
                  </p>
                ))}
              </div>
              <div className="whoc__foot">
                <button className="btn btn--primary" onClick={() => onNavigate('agencies')}>
                  For Agencies
                  <IconArrowRight size={16} />
                </button>
              </div>
            </article>

            <article className="whoc__half reveal d2">
              <div className="whoc__rule" aria-hidden="true" />
              <header className="whoc__head">
                <span className="whoc__ic"><IconUser size={18} /></span>
                <p className="whoc__tag">If you are an agent</p>
              </header>
              <h3 className="whoc__title">Hear them before you pay for them.</h3>
              <div className="whoc__checks">
                {[
                  'Play the whole message before you spend anything',
                  'Buy only what matches your licences',
                  'See how long ago they rang, in plain brackets',
                  'Buy one, or several at once',
                  'The phone number the moment you buy',
                ].map((t) => (
                  <p key={t} className="whoc__row">
                    <span className="whoc__mark"><IconCheck size={13} /></span>
                    <span>{t}</span>
                  </p>
                ))}
              </div>
              <div className="whoc__foot">
                <button className="btn btn--ghost" onClick={() => onNavigate('agents')}>
                  For Agents
                  <IconArrowRight size={16} />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── Fair dealing ───────────────────────────────────────────────── */}
      <section className="section section--tint">
        <div className="shell">
          <div className="grid grid--4">
            {[
              { Icon: IconEye, title: 'Nothing hidden', text: 'Everything that decides whether a lead is worth buying is there before you buy it — the message included.' },
              { Icon: IconTag, title: 'No mark-up', text: 'You pay what the agency asked for. We never add anything to the listed price.' },
              { Icon: IconClock, title: 'Age shown plainly', text: 'How long ago the call came in is on the card, and at ninety days it comes off the board for good.' },
              { Icon: IconRefresh, title: 'Both sides keep records', text: 'Every sale and purchase is dated and listed for the agency and the agent.' },
            ].map((c, i) => (
              <article key={c.title} className={`card card--tint reveal d${(i % 4) + 1}`}>
                <span className="card__icon"><c.Icon size={19} /></span>
                <h3 className="card__title">{c.title}</h3>
                <p className="card__text">{c.text}</p>
              </article>
            ))}
          </div>

          <div className="statement mt-xl reveal">
            <span className="card__icon" style={{ marginInline: 'auto' }}><IconPlay size={20} /></span>
            <p className="statement__text">
              Buying a name and a number is a guess. Buying somebody you have already heard
              ask for help is not.
              <b> So there is nothing on this board without a voice on it.</b>
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────── */}
      <section className="section">
        <div className="shell shell--narrow">
          <Lede eyebrow="Questions" title="Before your first listing or purchase" />
          <div className="mt-xl reveal"><Faq items={FAQS} /></div>
        </div>
      </section>

      <CtaBand
        title="Open Callback Requests"
        text="It is only available to agencies and agents on the platform. Tell us which one you are and we will get you set up."
        onOpenModal={onOpenModal}
        onNavigate={onNavigate}
      />
    </>
  );
}

export default CallbackRequestsPage;
