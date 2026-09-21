import { useState, useEffect, useCallback } from 'react';
import { ROUTES, ROUTE_ALIASES, SITE_ORIGIN } from './lib/site';

import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import DemoModal from './components/DemoModal';

import HomePage from './pages/HomePage';
import AgenciesPage from './pages/AgenciesPage';
import AgentsPage from './pages/AgentsPage';
import CallbackRequestsPage from './pages/CallbackRequestsPage';
import PricingPage from './pages/PricingPage';
import TrustPage from './pages/TrustPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';

/* Every page has a real, shareable URL — the legal documents because Google's
 * consent screen and Meta's app review link straight to them, the rest because
 * a marketing page nobody can link to is not much of a marketing page. */

const PATH_TO_PAGE = {
  ...Object.fromEntries(Object.entries(ROUTES).map(([page, path]) => [path, page])),
  ...ROUTE_ALIASES,
};

const normalise = (pathname) => pathname.replace(/\/+$/, '') || '/';

const pageFromPath = (pathname) => PATH_TO_PAGE[normalise(pathname)] || 'home';

const PAGES = {
  home: HomePage,
  agencies: AgenciesPage,
  agents: AgentsPage,
  leads: CallbackRequestsPage,
  pricing: PricingPage,
  trust: TrustPage,
  contact: ContactPage,
};

const LEGAL_PAGES = ['privacy', 'terms', 'data-deletion'];

/* Title AND description for every page.
 *
 * The description matters as much as the title and used to be missing: index.html
 * carries one, written for the home page, and nothing ever changed it — so all ten
 * pages told Google they were about the same thing. Duplicate descriptions across a
 * whole site are a quality signal working against us, and they are what Google shows
 * under the link when it does use them.
 *
 * Keep each one honest, specific to its page, and roughly 150 characters — longer is
 * simply cut off. No dollar amounts: prices live in lib/site.js and nowhere else, and
 * a figure written here would be one more copy to go stale. */
const PAGE_META = {
  home: {
    title: 'InboundSelect — Every call your agency pays for, answered by the right agent',
    description:
      'InboundSelect puts every incoming call in front of the agents who are licensed for it and free right now. Agencies decide who gets which calls and what they pay.',
  },
  agencies: {
    title: 'For Agencies — InboundSelect',
    description:
      'Your callers, your agents, your numbers. Decide who receives which calls and what your agents pay, and keep the marketing that already works for you.',
  },
  agents: {
    title: 'For Agents — InboundSelect',
    description:
      'Every call that reaches you is someone who picked up the phone themselves. No lists, no cold calling — just conversations with people who already want to talk.',
  },
  leads: {
    title: 'Callback Requests — InboundSelect',
    description:
      'When nobody is free, the caller leaves a voice message. Your agency lists it at a price it sets, and its agents can listen to it before deciding to buy.',
  },
  pricing: {
    title: 'Pricing — InboundSelect',
    description:
      'One plan, and one thing to decide about it — whether it carries your name or ours. We never take a share of what your agents pay you.',
  },
  trust: {
    title: 'Trust & Safety — InboundSelect',
    description:
      "What we do to look after people's money and people's phone calls, and a straight account of where we are not there yet.",
  },
  contact: {
    title: 'Contact Us — InboundSelect',
    description:
      'Tell us how your calls work today and a person will reply. For agency owners, agents, and anyone wondering whether any of this applies to them.',
  },
  privacy: {
    title: 'Privacy Policy — InboundSelect',
    description:
      'How Inbound Select collects, uses, discloses and protects information, including call recordings, billing records, and data from a connected Google Calendar.',
  },
  terms: {
    title: 'Terms of Service — InboundSelect',
    description:
      'The terms that govern use of the InboundSelect platform by agencies, agents, and other authorized users.',
  },
  'data-deletion': {
    title: 'Data Deletion Instructions — InboundSelect',
    description:
      'Step-by-step instructions for disconnecting a connected account, and for requesting deletion of your information from InboundSelect.',
  },
};

/** Set an existing head tag's value, or create the tag if index.html has not got one. */
const setHeadTag = (selector, attr, value, make) => {
  let el = document.head.querySelector(selector);
  if (!el && make) {
    el = make();
    document.head.appendChild(el);
  }
  if (el) el.setAttribute(attr, value);
};

const setMetaName = (name, content) =>
  setHeadTag(`meta[name="${name}"]`, 'content', content, () => {
    const m = document.createElement('meta');
    m.setAttribute('name', name);
    return m;
  });

const setMetaProperty = (property, content) =>
  setHeadTag(`meta[property="${property}"]`, 'content', content, () => {
    const m = document.createElement('meta');
    m.setAttribute('property', property);
    return m;
  });

function App() {
  const [page, setPage] = useState(() => pageFromPath(window.location.pathname));
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState('demo');

  const openModal = useCallback((intent = 'demo') => {
    setModalIntent(typeof intent === 'string' ? intent : 'demo');
    setModalOpen(true);
  }, []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  useEffect(() => {
    const onPop = () => setPage(pageFromPath(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const meta = PAGE_META[page] || PAGE_META.home;
    document.title = meta.title;

    /* Description and the og:* pair travel with the page too — same reason as the
     * canonical below, and the same single tag in index.html to overwrite. */
    setMetaName('description', meta.description);
    setMetaProperty('og:title', meta.title);
    setMetaProperty('og:description', meta.description);

    /* The canonical URL has to move with the page, and index.html can only ever hold one.
     * Left alone it says `https://inboundselect.com/` on every page, which tells Google
     * that /pricing, /for-agencies and the rest are duplicates of the home page — so it
     * indexes the home page and drops them. The sitemap cannot override that; a canonical
     * tag beats a sitemap entry, so the two have to agree.
     *
     * Note this resolves through ROUTES, not the address bar. An alias like /privacy or
     * /marketplace therefore points at its real URL (/privacy-policy, /callback-requests),
     * which is what folds the old address's ranking into the current one instead of
     * competing with it. */
    const path = ROUTES[page] || ROUTES.home;
    const url = path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;

    setHeadTag('link[rel="canonical"]', 'href', url, () => {
      const l = document.createElement('link');
      l.setAttribute('rel', 'canonical');
      return l;
    });
    setMetaProperty('og:url', url);
  }, [page]);

  const navigate = useCallback((dest) => {
    const path = ROUTES[dest] || ROUTES.home;
    if (normalise(window.location.pathname) !== normalise(path)) {
      window.history.pushState({}, '', path);
    }
    setPage(dest);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const isLegal = LEGAL_PAGES.includes(page);
  const PageBody = PAGES[page] || HomePage;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <SiteHeader currentPage={page} onNavigate={navigate} onOpenModal={openModal} />

      <main id="main">
        {isLegal ? (
          <LegalPage doc={page} onNavigate={navigate} />
        ) : (
          <PageBody onNavigate={navigate} onOpenModal={openModal} />
        )}
      </main>

      <SiteFooter onNavigate={navigate} onOpenModal={openModal} />

      <DemoModal isOpen={modalOpen} intent={modalIntent} onClose={closeModal} />
    </>
  );
}

export default App;
