import { LEGAL_ENTITY, WEBSITE, CONTACT_EMAIL, PHONE } from './legalMeta';

function PrivacyPolicyDoc({ onNavigate }) {
  return (
    <>
      <p>
        This Privacy Policy explains how {LEGAL_ENTITY}, doing business as Inbound Select
        (&ldquo;Inbound Select,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;),
        collects, uses, discloses, and protects information in connection with{' '}
        <a href={WEBSITE} target="_blank" rel="noopener noreferrer">inboundselect.com</a> and the
        related applications, dashboards, call-routing tools, internal Callback Requests feature, and
        services (collectively, the &ldquo;Platform&rdquo;).
      </p>
      <p>
        Inbound Select provides technology infrastructure to insurance agencies and licensed
        insurance professionals. Agencies generally determine why caller information is collected
        and how it is used. Inbound Select processes that information to provide the Platform and
        also processes limited information for its own business purposes, including billing,
        security, fraud prevention, support, legal compliance, and enforcement of its agreements.
      </p>

      <h2>1. Who this policy covers</h2>
      <ul>
        <li>Agencies, IMOs, FMOs, administrators, and other organizations using the Platform.</li>
        <li>Agents and other authorized users registered under an Agency.</li>
        <li>Visitors to our public website.</li>
        <li>Individuals whose calls or related information are processed through an Agency&rsquo;s use of the Platform.</li>
      </ul>
      <p>
        Callers are generally customers or prospects of the Agency associated with the tracking
        number they called, not customers of Inbound Select. Callers should normally direct
        requests about the Agency&rsquo;s use of their information to that Agency. Inbound Select
        will assist Agencies with verified requests as required by law and contract.
      </p>

      <h2>2. Information we collect</h2>

      <h3>2.1 Account and business information</h3>
      <p>
        We may collect names, email addresses, phone numbers, business names, roles, referral and
        hierarchy relationships, account identifiers, login and authentication records,
        insurance-license details, authorized states and products, preferences, support
        communications, and administrative audit logs.
      </p>

      <h3>2.2 Payment and billing information</h3>
      <p>
        Payments may be processed through Stripe or another payment provider. We generally do not
        store complete payment-card numbers. We may receive and store transaction records, Wallet
        balances, ledger entries, subscription status, seat counts, invoice history, refunds,
        chargeback information, payment-provider identifiers, and related billing data.
      </p>

      <h3>2.3 Call and telephony information</h3>
      <p>
        For calls handled through the Platform, we may process the caller&rsquo;s phone number,
        dialed number, timestamps, duration, routing attempts, connection status, agent assignment,
        caller state, product category, disposition, notes, campaign-tracking values, and associated
        billing events.
      </p>

      <h3>2.4 Call recordings and transcripts</h3>
      <p>
        Calls may be recorded or transcribed when enabled by the Agency. Recording laws may apply to
        inbound and outbound calls and may require disclosure or consent from one or all
        participants. The Agency controls the decision to record and is responsible for providing
        legally sufficient disclosures, obtaining required consents, configuring recording, and
        complying with applicable law. Inbound Select may store, transmit, display, or provide access
        to recordings and transcripts as part of the Platform.
      </p>

      <h3>2.5 Follow-up and internal Callback Requests information</h3>
      <p>
        The Platform may allow an Agency and its Agents to create follow-up records or make Voicemail
        Lead Listings available through the internal Callback Requests feature. A Callback Request Listing
        is a record of an inbound call placed to that Agency&rsquo;s own tracking number that was not
        answered by an Agent and on which the caller left a recorded voice message of at least five
        seconds. Information is available only to eligible Agents registered within the same Agency
        organization that supplied the record. The Platform does not make Callback Request Listings
        available to another Agency or to Agents outside the originating Agency organization.
        Depending on the listing and Agency configuration, information made available may include the
        consumer&rsquo;s phone number, inquiry date and time, state, product category, call outcome,
        notes, recording or transcript, consent information, suppression status, and related metadata.
      </p>
      <p>
        An inbound call does not automatically authorize every later call, text, or other
        communication. The originating Agency and its Agents are responsible for determining whether
        follow-up communication is lawful and consistent with the consumer&rsquo;s permissions,
        disclosures, opt-outs, and applicable Do-Not-Call rules.
      </p>

      <h3>2.6 Advertising and integration data</h3>
      <p>
        If an Agency connects Meta Ads or another advertising integration, we may receive account
        identifiers, campaign names, spend, impressions, clicks, conversions, or other data
        authorized by the Agency. Advertising access is read-only unless we clearly state otherwise.
      </p>

      <h3>2.7 Google Calendar</h3>
      <p>
        An Agent may choose to connect a Google Calendar so that appointments booked in the Platform
        appear on it. Connecting is optional, is done by the individual Agent, and is never required
        to use the Platform. Nothing is connected on an Agent&rsquo;s behalf by an Agency or by us.
      </p>
      <p>
        When an Agent connects, Google gives us permission to view and edit events on that
        Agent&rsquo;s calendars, and we receive the Google account email address so the Agent can see
        which account is connected. We use this permission for two things only:
      </p>
      <ul>
        <li>Creating, updating, and deleting the calendar entries for appointments the Agent schedules in the Platform.</li>
        <li>Reading events in a selected date range so the Agent&rsquo;s appointment calendar can show existing commitments and avoid double-booking.</li>
      </ul>
      <p>
        We do not read, copy, or store the contents of an Agent&rsquo;s other calendar events beyond
        what is needed to display that date range, and we do not share calendar information with the
        Agency, with other Agents, or with any third party. Section 4 describes the further limits we
        accept on all Google data.
      </p>

      <h3>2.8 Usage, device, and website information</h3>
      <p>
        We may collect IP address, browser and device type, operating system, pages viewed, feature
        interactions, session information, authentication cookies, diagnostic logs, security events,
        approximate location derived from IP address, and similar technical information.
      </p>

      <h2>3. How we use information</h2>
      <ul>
        <li>Provide, operate, maintain, and improve call routing, recording, billing, Callback Requests, analytics, and administrative features.</li>
        <li>Confirm eligibility, state licensing settings, routing rules, and organizational access.</li>
        <li>Process subscriptions, Wallet transactions, usage charges, Callback Request transactions, invoices, and payment disputes.</li>
        <li>Display call, campaign, and performance analytics to authorized users.</li>
        <li>Enable Agency-directed follow-up workflows and internal Callback Request transactions within the originating Agency organization.</li>
        <li>Provide customer support and communicate about accounts or service changes.</li>
        <li>Detect and prevent fraud, abuse, unauthorized access, and security incidents.</li>
        <li>Comply with law, respond to legal process, enforce agreements, and resolve disputes.</li>
        <li>Create aggregated or de-identified information for analytics, capacity planning, and product improvement.</li>
      </ul>
      <p>
        We do not use Google Calendar data or Meta advertising data for behavioral advertising,
        credit decisions, or model training. We do not independently determine that a consumer
        should receive an outbound sales call or text.
      </p>

      <h2 id="google">4. Google API Services</h2>
      <p>
        Inbound Select&rsquo;s use and transfer of information received from Google APIs will adhere
        to the{' '}
        <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">
          Google API Services User Data Policy
        </a>, including the Limited Use requirements. We use Google user data only to provide or
        improve user-facing features requested by the connecting user; do not use it for advertising;
        do not transfer it except as necessary to provide those features, comply with law, protect
        security, or complete a disclosed business transaction; and do not allow human access except
        with affirmative permission, for security, to comply with law, or where the information is
        aggregated and anonymized.
      </p>

      <h3>4.1 What we request, and why</h3>
      <p>
        Google Calendar is the only Google service the Platform connects to, and we request a single
        permission for it:
      </p>
      <ul>
        <li>
          <strong>View and edit events on all your calendars</strong>{' '}
          (<code>.../auth/calendar.events</code>) &mdash; so the Platform can add an appointment an
          Agent schedules, change it when the Agent reschedules, remove it when the Agent cancels,
          and show the Agent the events already in a chosen date range so they do not double-book.
        </li>
      </ul>
      <p>
        We do not request permission to create, share, or delete calendars themselves, to change
        sharing settings, or to read any other Google service. An Agent&rsquo;s Gmail, Contacts,
        Drive, and Google Ads data are not accessible to the Platform and are never requested.
      </p>

      <h3>4.2 How Google data is stored and protected</h3>
      <p>
        The access credential Google issues is encrypted before it is stored, using AES-256-GCM with
        a key held outside the database. Calendar events retrieved for a date range are shown to the
        Agent who connected the calendar and are not stored as a copy of the Agent&rsquo;s calendar.
        We keep the Google account email address so the Agent can confirm which account is connected,
        and the identifier of each event the Platform itself created so it can be updated or removed
        later.
      </p>

      <h3>4.3 Disconnecting</h3>
      <p>
        An Agent can disconnect at any time from <em>Profile</em> &rarr; <em>Google Calendar</em> in
        the Platform. Disconnecting revokes our permission with Google immediately and deletes the
        stored credential. Appointments already written to the Agent&rsquo;s calendar are left in
        place, because they are the Agent&rsquo;s own records. An Agent may also revoke access
        directly from their{' '}
        <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">
          Google Account permissions page
        </a>. Full instructions are in the{' '}
        <button className="legal__link" onClick={() => onNavigate('data-deletion')}>Data Deletion Instructions</button>.
      </p>

      <h2>5. Meta Platform Data</h2>
      <p>
        Data received through the Meta Marketing API is used to provide advertising-performance
        analytics to the connecting Agency. We process Meta Platform Data according to applicable
        Meta terms and developer policies. Removing the integration stops future syncs and initiates
        deletion of stored credentials and cached campaign data as described in the{' '}
        <button className="legal__link" onClick={() => onNavigate('data-deletion')}>Data Deletion Instructions</button>.
      </p>

      <h2>6. How we disclose information</h2>

      <h3>6.1 Within an Agency organization</h3>
      <p>
        Agency administrators and authorized users may access information based on the Platform&rsquo;s
        hierarchy and permission settings. This may include call logs, recordings, performance
        metrics, account information, and billing data for users within the same organization.
      </p>

      <h3>6.2 Internal Callback Requests access</h3>
      <p>
        Where an Agency enables Callback Requests, information associated with an unanswered inbound
        call on which the caller left a recorded voice message of at least five seconds may be made
        available only to eligible Agents registered within that same Agency
        organization. The originating Agency determines whether to list the information, which of its
        Agents may access it, the information included, and any associated Wallet price or charge.
        Inbound Select provides the technical and transaction infrastructure and may receive a
        platform or transaction fee. Inbound Select does not use Callback Requests to transfer
        caller information from one Agency organization to another.
      </p>
      <p>
        Access to a Callback Request Listing does not guarantee or independently create permission
        for an Agent to contact the consumer. The originating Agency and purchasing Agent must
        independently verify a lawful basis before initiating calls, texts, prerecorded
        communications, or other follow-up.
      </p>

      <h3>6.3 Service providers</h3>
      <p>
        We may disclose information to vendors that help operate the Platform, such as telephony,
        payment, hosting, database, security, analytics, email, support, and integration providers.
        These providers may process information only as necessary to perform services for us, subject
        to their agreements and applicable law.
      </p>

      <h3>6.4 Legal and safety reasons</h3>
      <p>
        We may disclose information when required by law, subpoena, court order, or regulatory
        request, or when reasonably necessary to protect rights, safety, property, consumers, the
        Platform, or the public.
      </p>

      <h3>6.5 Business transactions</h3>
      <p>
        Information may be transferred in connection with a merger, financing, acquisition,
        reorganization, bankruptcy, or sale of assets, subject to appropriate notice and legal
        requirements.
      </p>

      <h2>7. Internal Callback Requests characterization</h2>
      <p>
        Callback Requests is an internal feature of the originating Agency organization. Inbound
        Select does not independently originate consumer inquiries and does not distribute Voicemail
        Lead Listings to unrelated Agencies or their Agents. The originating Agency remains
        responsible for the collection, internal availability, permitted use, and follow-up
        associated with its records.
      </p>
      <p>
        Inbound Select evaluates its obligations based on the actual Platform configuration,
        applicable thresholds, jurisdictions, and data flows. Agencies remain responsible for their
        own disclosures, registrations, and compliance duties arising from their collection, listing,
        purchase, or use of consumer information.
      </p>

      <h2>8. Call recording and consent</h2>
      <p>
        Inbound and outbound calls may be subject to federal and state recording or interception
        laws. Some jurisdictions may require consent from all participants. Agencies are responsible
        for determining which laws apply, playing or delivering required disclosures before recording
        begins, obtaining required consent, preserving evidence of compliance, and disabling
        recording where necessary. Inbound Select does not warrant that any default announcement or
        configuration satisfies every jurisdiction.
      </p>

      <h2>9. Cookies and similar technologies</h2>
      <p>
        We may use cookies, local storage, and similar technologies for authentication, security,
        preferences, analytics, and Platform operation. Our public website may also use analytics or
        advertising technologies. Where required, we will provide appropriate notice or consent
        controls. Browser settings may allow you to block certain cookies, but doing so may affect
        Platform functionality.
      </p>

      <h2>10. Data security</h2>
      <p>
        We maintain administrative, technical, and organizational safeguards designed to protect
        information based on its nature and associated risks. Safeguards may include encryption in
        transit, access controls, credential protection, tenant separation, monitoring, and logging.
        No system is completely secure, and users are responsible for protecting credentials and
        promptly reporting suspected misuse.
      </p>

      <h2>11. Data retention</h2>
      <ul>
        <li>Account and profile information: for the life of the account and generally up to 90 days afterward, unless a longer period is required for legal, security, dispute, or operational reasons.</li>
        <li>Financial, invoice, tax, Wallet, and transaction records: generally seven years or as otherwise required by law.</li>
        <li>Call metadata, recordings, transcripts, and notes: according to Agency configuration, contractual terms, active disputes, and legal requirements.</li>
        <li>Security and administrative logs: generally up to 24 months, subject to operational and legal needs.</li>
        <li>Support records: generally up to three years after resolution.</li>
        <li>Google Calendar credentials: revoked with Google and deleted from our systems at the moment an Agent disconnects.</li>
        <li>Meta credentials: deleted promptly after disconnection or revocation; cached campaign data is deleted from production systems within 30 days.</li>
        <li>Backups: deleted information may remain in encrypted backups for up to 35 days before normal cycling removes it.</li>
      </ul>
      <p>
        Third-party providers may retain certain records according to their own legal, security,
        fraud-prevention, telecommunications, and backup requirements.
      </p>

      <h2>12. Privacy rights and choices</h2>
      <p>
        Depending on applicable law and your relationship with the Platform, you may have rights to
        access, correct, delete, restrict, object to, or obtain a copy of personal information. You
        may submit a request to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We may need
        to verify your identity and coordinate with the Agency that controls the relevant account or
        caller relationship.
      </p>
      <p>
        Where applicable law grants specific rights, including rights under state privacy laws or
        international privacy laws, we will honor those rights as required. We may deny or limit a
        request where an exception applies, including legal retention, fraud prevention, security,
        billing, active disputes, or another person&rsquo;s rights.
      </p>
      <p>
        Consumers may also submit opt-out, Do-Not-Call, consent-revocation, or suppression requests
        directly to the Agency or Agent that contacted them. Those requests may need to be
        communicated among authorized Agents within the same Agency organization that previously
        accessed the record.
      </p>

      <h2>13. Children</h2>
      <p>
        The Platform is intended for businesses and licensed insurance professionals and is not
        directed to children under 18. We do not knowingly collect personal information directly from
        children under 18 through account registration.
      </p>

      <h2>14. International processing</h2>
      <p>
        The Platform is primarily hosted and operated in the United States. If information is accessed
        or submitted from another country, it may be transferred to and processed in the United States
        and other locations where our providers operate.
      </p>

      <h2>15. Changes to this policy</h2>
      <p>
        We may update this Privacy Policy. We will post the revised version and update the Last
        Updated date. Material changes may be communicated by email, in-app notice, or another
        reasonable method.
      </p>

      <h2>16. Contact</h2>
      <p>
        {LEGAL_ENTITY}<br />
        East Lansing, Michigan, United States<br />
        Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><br />
        Phone: <a href={`tel:+1${PHONE.replace(/\D/g, '')}`}>{PHONE}</a>
      </p>
    </>
  );
}

export default PrivacyPolicyDoc;
