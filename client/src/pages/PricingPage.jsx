import Lede from '../components/Lede';
import Faq from '../components/Faq';
import CtaBand from '../components/CtaBand';
import {
  PLANS, ADD_ONS, BILLABLE_SECONDS, CALL_FEE, CALL_FEE_TRIGGER, LEADS_SPLIT, AGENT_BAND,
} from '../lib/site';
import {
  IconArrowRight, IconCheck, IconPhone, IconTag, IconPlay, IconChart,
  IconShield, IconDownload, IconMegaphone, IconList, IconInfo, IconCard,
} from '../lib/icons';

/* Prices live in ../lib/site.js, which takes them from the billing catalog —
 * what the product actually charges. No amount is written into this file.
 *
 * There is no billing-period switch on this page. Annual was withdrawn from
 * sale in September 2026 and the product cannot start an annual subscription
 * through any door, so offering the choice here would sell something nobody
 * can buy. */

const EVERY_PLAN = [
  { Icon: IconPhone, label: 'Live calls to the right agent' },
  { Icon: IconTag, label: 'Callback Requests' },
  { Icon: IconMegaphone, label: 'Advertising spend beside your calls' },
  { Icon: IconPlay, label: 'Call recordings' },
  { Icon: IconChart, label: 'Team and call reporting' },
  { Icon: IconDownload, label: 'Exports of everything' },
  { Icon: IconShield, label: 'Licence checks on every call' },
  { Icon: IconList, label: 'Itemised billing on both sides' },
];

const FAQS = [
  {
    q: 'When do we actually pay anything?',
    a: 'You give us a card when you apply, and it is not charged then. We look at the application, and the card is charged once — the day we approve your agency. If we do not approve you, the card is removed and nothing is ever taken.',
  },
  {
    q: 'What counts as a connected call?',
    a: `Only a call that stays connected for at least ${BILLABLE_SECONDS} seconds. Anything shorter is never counted and never charged, so wrong numbers and instant hang-ups cost you nothing.`,
  },
  {
    q: 'Is there a block of calls included in the plan?',
    a: `No, and we would rather be plain about it than bury it. There is no monthly allowance. Every connected call is ${CALL_FEE}, from the first one, on top of the plan.`,
  },
  {
    q: 'How often is that charged?',
    a: `Connected calls are not charged one at a time. They gather up and are charged when they reach ${CALL_FEE_TRIGGER}, or on a Monday, whichever comes first — and you can open the list of individual calls behind any amount.`,
  },
  {
    q: `What happens when we go past ${AGENT_BAND.included} agents?`,
    a: `Agents ${AGENT_BAND.included + 1} to ${AGENT_BAND.cap} are ${AGENT_BAND.price} a month each. From the ${AGENT_BAND.cap + 1}st, extra agents cost nothing, so the most you can ever pay for agents is ${AGENT_BAND.ceiling} a month no matter how many you carry.`,
  },
  {
    q: 'What do our agents pay, and does any of it come to you?',
    a: 'You decide what your agents pay, and all of it goes to your own Stripe account. We take no share of it. Our fee is the plan you are on, and that is the whole arrangement.',
  },
  {
    q: 'Can we pay for a year up front?',
    a: 'No. Everything is monthly. We used to offer a yearly price and withdrew it, so there is only one term to think about.',
  },
  {
    q: 'Are payments refunded if we change our minds?',
    a: 'No, and we would rather say so plainly than surprise anyone. Nothing here is refunded — not a removed agent, not a change of plan. In exchange, nothing you have already paid for is ever taken away early: you keep it to the end of the month you paid for.',
  },
  {
    q: 'How are card details handled?',
    a: 'Through Stripe. Card details go straight to them and are never stored on our systems. The money your agents pay you goes into your own Stripe account, not ours.',
  },
];

function PricingPage({ onNavigate, onOpenModal }) {
  return (
    <>
      <section className="pagehero">
        <div className="shell">
          <p className="eyebrow eyebrow--center">Pricing</p>
          <h1 className="pagehero__title">
            One plan, one decision. <em>The rest is yours.</em>
          </h1>
          <p className="pagehero__text">
            There is one plan and one thing to decide about it — whether it carries your
            name or ours. We never take a share of what your agents pay you, and we never
            sell you a caller you already paid to reach.
          </p>
        </div>
      </section>

      {/* ── Plans ──────────────────────────────────────────────────────── */}
      <section className="section section--tight">
        <div className="shell">
          <div className="plans">
            {PLANS.map((plan, i) => (
              <article
                key={plan.key}
                className={`plan reveal d${i + 1}${plan.featured ? ' plan--featured' : ''}`}
              >
                {plan.badge && <span className="plan__badge">{plan.badge}</span>}

                <div>
                  <h2 className="plan__name">{plan.name}</h2>
                  <p className="plan__pitch">{plan.pitch}</p>
                </div>

                <div>
                  <p className="plan__price">
                    <span className="plan__amount">{plan.monthly}</span>
                    <span className="plan__per">per month</span>
                  </p>
                  <p className="plan__annual-note">
                    Monthly, and only monthly. Stop whenever you like.
                  </p>
                </div>

                <span className="plan__rule" />

                <ul className="plan__list">
                  {plan.includes.map((f) => (
                    <li key={f.strong} className="plan__item">
                      <IconCheck size={15} />
                      <span><strong>{f.strong}</strong> {f.text}</span>
                    </li>
                  ))}
                </ul>

                <div className="plan__cta">
                  <button
                    className={`btn btn--block ${plan.featured ? 'btn--primary' : 'btn--ghost'}`}
                    onClick={() => onOpenModal('agency')}
                  >
                    {plan.cta}
                  </button>
                </div>
              </article>
            ))}
          </div>

          <p className="form-note text-center mt-lg">
            Prices are in US dollars, and every connected call is {CALL_FEE} on top —{' '}
            the full list is below. There is no bigger tier to move up to: agents stop
            costing anything past {AGENT_BAND.cap}, so the plan carries an agency of any size.{' '}
            <button className="btn btn--quiet" onClick={() => onNavigate('contact')}>Talk to us</button>{' '}
            if your setup is unusual.
          </p>
        </div>
      </section>

      {/* ── In every plan ──────────────────────────────────────────────── */}
      <section className="section section--tint">
        <div className="shell">
          <Lede
            eyebrow="Included either way"
            title="No cut-down version of the platform"
            text="Everything below comes with the plan. The only difference between the two prices above is whose name and colours your agents see."
          />
          <div className="grid grid--4 mt-xl">
            {EVERY_PLAN.map((f, i) => (
              <div key={f.label} className={`card card--tint reveal d${(i % 4) + 1}`} style={{ padding: '22px' }}>
                <span className="card__icon" style={{ marginBottom: 14 }}><f.Icon size={19} /></span>
                <p className="card__title" style={{ marginBottom: 0, fontSize: 'var(--t-sm)' }}>{f.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Add-ons and usage ──────────────────────────────────────────── */}
      <section className="section">
        <div className="shell">
          <Lede
            eyebrow="Everything else"
            title="The only other things you can be charged for"
            text="This is the complete list. There is nothing charged that is not on this page."
          />

          <div className="ratecard mt-xl reveal">
            <div className="raterow raterow--head">
              <span>What it is</span>
              <span>What it costs</span>
              <span>How it works</span>
            </div>
            {ADD_ONS.map((a) => (
              <div key={a.name} className="raterow">
                <span className="raterow__name">{a.name}</span>
                <span className="raterow__price">{a.price}</span>
                <span className="raterow__note">{a.note}</span>
              </div>
            ))}
          </div>

          <div className="card card--tint mt-lg reveal" style={{ display: 'grid', gridTemplateColumns: '40px minmax(0,1fr)', gap: 16, alignItems: 'start' }}>
            <span className="card__icon" style={{ marginBottom: 0, width: 40, height: 40 }}><IconInfo size={18} /></span>
            <p className="card__text">
              <strong style={{ color: 'var(--text)' }}>Each of these is billed on its own,</strong>{' '}
              with its own invoice, so you can always tell what an amount was for.
              Nothing is bundled into a single figure you cannot break down.
            </p>
          </div>
        </div>
      </section>

      {/* ── What agents pay ────────────────────────────────────────────── */}
      <section className="section section--ink">
        <div className="shell split">
          <div className="reveal">
            <p className="eyebrow">What your agents pay</p>
            <h2 className="lede__title">That part is entirely up to you</h2>
            <p className="lede__text">
              There is no agent price set by us, because it is not our money. You decide
              what an agent pays to be part of your call flow, we collect it on the days
              you said, and it lands in your own account.
            </p>
            <div className="checks mt-lg">
              {[
                ['A monthly amount, an amount per call, or both', 'Whatever suits how you run things.'],
                ['Paid into your own Stripe account', 'Never held by us and never taken from.'],
                ['We take no share of it', 'Not a percentage, not a fee, not a cut.'],
              ].map(([k, v]) => (
                <p key={k} className="checks__item">
                  <span className="checks__mark"><IconCheck size={13} /></span>
                  <span><strong>{k}</strong> — {v}</span>
                </p>
              ))}
            </div>
          </div>

          <div className="split__media reveal d2">
            <div className="panel">
              <div className="panel__head">
                <span className="panel__title"><IconCard size={16} />Where the money goes</span>
              </div>
              <div className="panel__items">
                {[
                  { k: 'Your agents pay you', s: 'Into your Stripe account · you set the amount' },
                  { k: 'You pay us for the platform', s: 'Your plan, and only what is listed above' },
                  {
                    k: 'Callback Requests sales are split',
                    s: `Your agency keeps ${LEADS_SPLIT.agency} · we keep ${LEADS_SPLIT.platform}`,
                  },
                ].map((r) => (
                  <div key={r.k} className="panel__item">
                    <span className="panel__item-ic"><IconArrowRight size={14} /></span>
                    <span>
                      <span className="panel__item-k">{r.k}</span>
                      <span className="panel__item-s">{r.s}</span>
                    </span>
                  </div>
                ))}
              </div>
              <p className="panel__note">
                <IconShield size={14} />
                Card details are handled by Stripe and never stored on our systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────── */}
      <section className="section">
        <div className="shell shell--narrow">
          <Lede eyebrow="Questions" title="Straight answers about the money" />
          <div className="mt-xl reveal"><Faq items={FAQS} /></div>
        </div>
      </section>

      <CtaBand
        title="Want to see the number for your agency?"
        text="Tell us how many agents you have and roughly how many calls a month come in. We will work out what you would actually pay, connected calls included, and send it back to you."
        intent="agency"
        onOpenModal={onOpenModal}
        onNavigate={onNavigate}
      />
    </>
  );
}

export default PricingPage;
