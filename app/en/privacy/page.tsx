import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "../../_components/LegalShell";
import { analyticsEnabled, analyticsProducts, getAnalyticsConfig } from "../../_lib/analytics";
import { posthogCookieMonths } from "../../_lib/retention";
import { legalPaths } from "../../_lib/legal";

export const metadata: Metadata = { title: "Privacy · Witness", description: "Privacy policy for the website, the Witness app, and the activation service.", robots: { index: false, follow: false } };

export default function PrivacyPage() {
  // Mirrors the German page: section 8 describes the tags that are configured.
  const configuration = getAnalyticsConfig();
  const measuring = analyticsEnabled(configuration);
  const { analytics, ads, product } = analyticsProducts(configuration);
  // The two Google tags share a paragraph; PostHog gets its own, because it
  // answers a different question and is a different provider. With no Google
  // configured the Google paragraph may not appear at all.
  const google = analytics || ads;
  // One period per thing that has one. A list rather than a sentence, because
  // a sentence with switched-off branches would have to say what there is
  // *not* -- and "no cookies" is this document's way of saying the site does
  // not measure at all. It may not appear here by accident.
  const retentions = [
    google && "Google’s cookies expire after at most 24 months",
    analytics && "in Google Analytics user and event data is deleted after 14 months",
    product && `PostHog’s identifier expires after ${posthogCookieMonths} months`,
    product && "the events in PostHog are deleted once they are no longer needed for that purpose, and at the latest when the project is closed — PostHog offers no automatic retention period to configure, and we will not state one here that we could not keep",
    product && "on request we delete the events belonging to you, see section 13",
  ].filter((period): period is string => Boolean(period)).join("; ");
  // What may store anything at all once consent is given, as one phrase.
  const storers = [analytics && "Google Analytics", ads && "Google Ads", product && "PostHog"]
    .filter((name): name is string => Boolean(name));
  const storerPhrase = storers.length > 1
    ? `${storers.slice(0, -1).join(", ")} and ${storers[storers.length - 1]}`
    : storers[0];
  const tools = analytics && ads
    ? <><strong>Google Analytics 4</strong> and the <strong>Google Ads conversion tag</strong></>
    : analytics
      ? <><strong>Google Analytics 4</strong></>
      : <>the <strong>Google Ads conversion tag</strong></>;
  return <LegalShell
    locale="en"
    page="privacy"
    eyebrow="Privacy"
    title="Clear limits on your data"
    updated="22 November 2026"
    notice={<><b>This policy is written from the code, not from an intention.</b> Every line describes what the app and the service actually do today. If a future version ever sends something new, this says so before that version is published. The German text is at <Link href={legalPaths.de.privacy}>/datenschutz</Link>.</>}
  >
    <h2>1. Controller</h2>
    <p>Ihor Skakovskyi, Ostrovského 26, 150 00 Praha 5, Czech Republic<br />IČO 17328691<br />E-mail: <a href="mailto:hallo@witnessmac.com">hallo@witnessmac.com</a><br />Telephone: +420 607 643 905</p>
    <p>No data protection officer has been appointed; the legal conditions for one are not met by a sole trader of this size doing this processing. The address above handles everything to do with data protection.</p>

    <h2>2. The short version</h2>
    <p>Nothing you dictate leaves your Mac. Not the audio, not the transcript, not the processed text, not your vocabulary, not the names of the applications you dictate into, and nothing derived from any of them. There is no product account, no sign-in and no analytics software <strong>in the app</strong>.</p>
    <p><strong>This website is a different matter, and the two are placed side by side deliberately.</strong> This product&apos;s promise is about the app on your Mac, not about this page: it is a sales page, we pay for people to find it, and a sales page may measure who visits it. What this page actually does today is in section 8.</p>
    <p>The app also asks GitHub once a day whether a newer version exists (you can switch that off in Settings), and does so when you press “Check for updates”; it downloads an update only after you choose to install it. The complete list is in section 4.</p>

    <h2>3. What stays on your Mac</h2>
    <p>Speech recognition runs in the app, against a model on your disk. Audio is held in memory for the length of one utterance and discarded when the next begins or when you close the review. It is never written to disk.</p>
    <p>Your vocabulary, the risk markings, the text processing and the review view are local computation over local text. There is no network code in them.</p>
    <p><strong>File transcripts from Witness 0.6.29.</strong> When you choose an audio or video file, your selected speech model processes it on this Mac. Witness does not copy the recording. To play a passage, the app reads it from your original file.</p>
    <p>The finished transcript stays under <code>~/Library/Application Support/Witness/Transcripts</code> with timestamps, recognition warnings, selected languages, and the original file name, path and duration. Notes and speaker labels are saved there if you add them. The associated data stays on your Mac until you delete the transcript in Witness. Your original file stays in place. Witness does not transmit the recording, its path, the transcript or data derived from their contents.</p>

    <h2>4. What the app transmits — in full</h2>
    <div className="legal-table">
      <table>
        <thead><tr><th>What</th><th>When</th><th>To whom</th><th>Why</th></tr></thead>
        <tbody>
          <tr><td>A request for the speech model</td><td>At first launch, when the active model is missing, or after you choose Download and select in Settings or setup</td><td>Hugging Face and its file/CDN redirects</td><td>Fetching a static file. One way — nothing is uploaded</td></tr>
          <tr><td>Your e-mail address and a device identifier</td><td>You press “Send me a key”. For a subscription this also happens automatically in the background, about once a month, when the key is in its last week</td><td>Our activation service at <code>api.witnessmac.com</code></td><td>Issuing a licence key for this Mac, and renewing a subscription key before it expires</td></tr>
          <tr><td>A licence key you already hold</td><td>You press “Remove from this Mac”</td><td>The same service</td><td>Freeing one of the two Macs your licence covers</td></tr>
          <tr><td>Nine events about setup and the trial, each with an app version, a macOS major and minor version, and a random number made at install</td><td>The app is installed, the speech model starts arriving, arrives or fails, a press finds it still arriving, the microphone is refused, a trial starts, the app asks for an e-mail address, or it puts the prices on screen, unless you switch this off</td><td>The same service</td><td>Counting how many installations first use dictation or file transcription successfully and how many people continue after the trial</td></tr>
          <tr><td>An HTTPS request for the update catalogue; the request URL, IP address and User-Agent, which identifies Witness, its version and Sparkle&apos;s version</td><td>Once a day while “Check for updates automatically” in Settings is on (the default), and when you press “Check for updates”</td><td>GitHub, which hosts the release catalogue</td><td>Finding a newer signed version</td></tr>
          <tr><td>An HTTPS request for the signed update file; the requested URL, IP address and User-Agent</td><td>You confirm the offered update</td><td>GitHub, which hosts the release file</td><td>Downloading the version you chose to install</td></tr>
        </tbody>
      </table>
    </div>
    <p>That is the complete list. The activation request has exactly two fields — <code>email</code> and <code>device</code> — and an automated test fails the moment a third is added. Update requests send no audio, dictated text, vocabulary, licence key, e-mail address or app content. Automatic installation and Sparkle system profiling are disabled. The daily check is on by default and can be switched off in Settings.</p>
    <p><strong>Update request retention:</strong> we do not receive or store GitHub&apos;s request logs. GitHub may retain IP addresses and request metadata under its <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noreferrer">privacy statement</a>; it does not publish a fixed retention period for these requests. Sparkle stores its local update state on your Mac until you remove the app&apos;s preferences.</p>
    <p>The device identifier is a salted SHA-256 of your Mac&apos;s hardware identifier, truncated to 128 bits. It cannot be turned back into a serial number, it applies only to this app, and it matches nothing outside it. It exists so that a licence covers two Macs rather than any number of them.</p>
    <p>The connection is HTTPS. An endpoint without encryption makes the app report itself as unconfigured rather than send an address in the clear, and no build has a setting that relaxes that.</p>
    <p>The declaration you make in the app before a checkout opens — that the key be delivered immediately, and that this gives up the right of withdrawal — is <strong>not</strong> transmitted. It is recorded in the local system log on your Mac and nowhere else.</p>

    <h2>4a. The nine product events, field by field</h2>
    <p>Witness builds fifteen events about setup and the licensing funnel. <strong>Nine of them are sent</strong>: <code>installed</code>, <code>model_download_started</code>, <code>model_ready</code>, <code>model_failed</code>, <code>dictation_blocked_by_model</code>, <code>microphone_denied</code>, <code>trial_started</code>, <code>activation_requested</code> and <code>paywall_shown</code>. The other six are written to the local system log on your Mac and go nowhere.</p>
    <p>The optional <code>trial_started</code> event can be triggered by the first successful dictation or the first finished file transcript. It carries no information about the recording or which feature you used.</p>
    <p>Each message is exactly this, and nothing else:</p>
    <pre><code>{'{"app_version":"0.4.0","event":"trial_started","install_id":"<a random UUID>","system_version":"15.0"}'}</code></pre>
    <p>Three events carry one more field, <code>qualifier</code>, whose value comes from a fixed list of words of its own. For <code>paywall_shown</code> it is one of four reasons the prices were shown. For <code>model_ready</code> it is one of four time buckets (<code>underOneMinute</code>, <code>underFiveMinutes</code>, <code>underFifteenMinutes</code>, <code>overFifteenMinutes</code>) and never a number of seconds. For <code>model_failed</code> it is <code>network</code>, <code>storage</code> or <code>other</code>, with no file name, path or system message. There is no sixth field, and an automated test fails if one is added without this page naming it.</p>
    <ul>
      <li><strong><code>install_id</code></strong> is a random value created once, when you install the app. It is derived from nothing, not from this Mac, not from you, not from your licence, so it cannot be joined to the device identifier above, to your e-mail address, or to anything outside this product.{product && " The same identifier is the only identifier these events carry in PostHog (section 5), so that installations can be counted and not only events. It is not your licence’s identifier."}</li>
      <li><strong><code>app_version</code></strong> and <strong><code>system_version</code></strong> are what they say. The macOS version is major and minor only, because a rare build number is an identifier.</li>
      <li><strong><code>event</code></strong> and <strong><code>qualifier</code></strong> are drawn from fixed lists in the app, and the service refuses anything outside them. Nothing you dictate is in this and nothing could be: there are five fields and none of them can hold a word you said.</li>
    </ul>
    <p><strong>The six setup events are sent at most once per installation.</strong> The model is loaded at every launch and the microphone is read again every time the app comes forward. An event each time would not be a step in a funnel but a record of when this Mac opens Witness. So the app remembers the names of the ones it has already sent, in <code>license.json</code> under <code>~/Library/Application Support/Witness/</code>, a readable file, and sends nothing the second time.</p>
    <p><strong>Turning it off</strong>: Settings → Privacy, one switch, which is on when you install the app. Off means none of the nine is sent, and nothing else about the app changes, neither the trial nor dictation nor the licence.</p>
    <p><strong>Two of them can happen before you have read that sentence.</strong> <code>installed</code> is sent when the app first starts, and <code>model_download_started</code> when it begins fetching the speech model at that same launch. The first-run screen carries the sentence about the switch and appears in the same first minute, behind the language question, but beside those two events and not before them. The other seven follow something you did. If that is not a trade you want, the switch turns all nine off.</p>
    <p><strong>Legal basis</strong>: Art. 6(1)(f) GDPR. Our legitimate interest is knowing how many installations reach a first dictation and where people stop using a product we are asking them to pay for. A count that only included people who agreed would count only those who did not stop, which is why the switch is on when you install the app. The interest is weighed against an identifier that is deliberately unlinkable to you and a message that cannot carry content. You can object at any time with the switch above, with no consequence for the trial, the licence, or dictation.</p>
    <p><strong>Retention</strong>: 90 days, then the rows are deleted. No IP address is stored for these events.{product && " The retention periods in section 8 apply to the copy passed on to PostHog."}</p>

    <h2>5. The activation service</h2>
    <p><strong>Purpose</strong>: to issue a licence key, mail it to you, recognise you when you activate a second Mac or replace one, and enforce the two-device limit.</p>
    <p><strong>Legal basis</strong>: Art. 6(1)(b) GDPR — performance of the contract for the trial or the licence. For keeping the payment provider&apos;s order identifier, additionally Art. 6(1)(c) GDPR, because tax retention duties attach to it. For the counter keyed to an IP address, Art. 6(1)(f) GDPR; our legitimate interest is protecting the service against automated abuse.</p>
    <p><strong>Processor</strong>: the service runs on Cloudflare Workers, and the licence table is a Cloudflare D1 database in Cloudflare&apos;s <em>EEUR (Eastern Europe)</em> region. Cloudflare runs the code and stores the table; it receives the data for no purpose of its own.</p>
    {product && <><p><strong>What the service reports to PostHog</strong>: six facts about the business, each when it happens — a trial was issued, a licence was bought, a paid licence reached its first Mac, a licence renewed, a licence was refunded, a subscription was cancelled on the website. They go to the same PostHog project in PostHog&apos;s <em>EU Cloud</em> that measures this site (section 8), so trials and sales can be counted next to visits and downloads. Each event carries a random identifier the service creates for the licence, the kind of licence, the payment provider&apos;s name, whether a purchase was an upgrade or the introductory offer, and — for payments — the amount and currency. <strong>It carries no e-mail address, no device identifier and no IP address</strong>, and it creates no person profile in PostHog, so an event says that a licence was sold, not who bought it. The legal basis is Art. 6(1)(f) GDPR; our legitimate interest is knowing how many trials and sales there are over time. The events are deleted on the same terms as this site&apos;s PostHog events.</p><p><strong>The service also passes the nine product events from section 4a on to this PostHog project</strong>, at the moment it accepts and stores them, so that the path from download to a first dictation can be seen next to this site&apos;s visits and downloads. Each carries the event name, the app&apos;s random <code>install_id</code> as its only identifier, the word in <code>qualifier</code> where there is one, and the app version and macOS major and minor version, which is only what the app already sends to the service. The <code>install_id</code> is not your licence&apos;s identifier and is not joined to it. <strong>No e-mail address, no device identifier, no licence identifier and no IP address is passed on</strong>, and PostHog creates no person profile. An event the service refuses, or drops for too many requests, is not passed on. If you switch product events off in the app, they reach neither the service nor PostHog. The legal basis is Art. 6(1)(f) GDPR; the deletion terms are those of the other PostHog events.</p></>}
    <p><strong>What is stored</strong> — this is the whole table:</p>
    <div className="legal-table">
      <table>
        <thead><tr><th>Stored</th><th>What for</th><th>How long</th></tr></thead>
        <tbody>
          <tr><td>Your e-mail address, lowercased</td><td>Identifies the licence</td><td>For the life of the licence</td></tr>
          <tr><td>The device identifier</td><td>The two-Mac limit</td><td>For the life of the licence, or until you release the Mac</td></tr>
          <tr><td>Kind, issue date, expiry, key id</td><td>What was issued</td><td>For the life of the licence</td></tr>
          <tr><td>The payment provider&apos;s order id</td><td>Reconciling a payment, and invoices</td><td>As long as tax law requires</td></tr>
          <tr><td>Your IP address, as a counter</td><td>Rate limiting, against abuse</td><td>24 hours, as a count and not as a log</td></tr>
          <tr><td>Provider identifiers for your purchase</td><td>Matching a later renewal or refund to your licence rather than to somebody else&apos;s</td><td>For the life of the licence</td></tr>
        </tbody>
      </table>
    </div>
    <p>The licence key itself is not stored. It is reproduced from the fields above when you ask for it again — which is also why asking twice gives you the same key rather than a second one.</p>

    <h2>6. Payment</h2>
    <p>The checkout runs at <strong>Stripe</strong> as payment service provider; we issue the invoice, through Stripe. Stripe is an independent controller for the payment processing; Stripe&apos;s own privacy policy applies.</p>
    <p>The app opens no payment page of its own and sees no card details: the buy buttons hand a URL to your browser. To our activation service, Stripe passes the address you bought with and identifiers for the order. The legal basis is Art. 6(1)(b) GDPR.</p>
    <p><strong>Cancellation and subscription management.</strong> The “Cancel contracts here” form takes your e-mail address and passes it to our activation service, which uses it to end the subscription at Stripe at the end of the paid period and to e-mail you the confirmation. The address sits for at most 24 hours as a counter key in the limit against abuse. “Manage subscription” takes you to the sign-in page of Stripe&apos;s customer portal; there Stripe processes your data as an independent controller. The legal basis is Art. 6(1)(b) GDPR.</p>

    <h2>7. E-mail</h2>
    <p>Licence keys are sent through <strong>Resend</strong> as a processor; the technical delivery runs over Amazon SES in the <em>eu-west-1 (Ireland)</em> region. The sender address is <code>keys@witnessmac.com</code>. These mails are contractual communication under Art. 6(1)(b) GDPR. Marketing to an address collected here would need its own, separately obtained consent; we send none.</p>
    <p>Incoming mail to <code>hallo@</code>, <code>keys@</code> and <code>dmarc@</code> is received by Cloudflare Email Routing and forwarded to a private mailbox of the provider at Google (Gmail). If you write to us, we process your message and your address in order to answer it (Art. 6(1)(b) or (f) GDPR) and keep the exchange as long as it is needed for follow-up questions or legal duties.</p>

    <h2>8. This website</h2>
    {measuring ? <>
    {google && <p>This page uses {tools} to measure which ad and which search term led to a visit and to a requested licence. The provider is Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland.</p>}
    {product && <><p>With <strong>PostHog</strong> we also measure how this page is used: which page you arrived from, which sub-pages you open, which buttons and links you click, how far you read, and whether the download started. That answers where this page fails — not who you are.</p>
    <p>The provider is <strong>PostHog, Inc.</strong>, 2261 Market Street #4008, San Francisco, CA 94114, USA, acting as a processor for us. The events are processed and stored in PostHog&apos;s <em>EU Cloud</em> in Frankfurt am Main. The requests do not go there directly but through <code>witnessmac.com/ingest</code>, and so through our own server: we pass on your IP address so that the country can be determined, but not this site&apos;s cookies. <strong>Session recording is switched off</strong> — no video of your visit and no recording of your mouse movements is created.</p></>}
    <p><strong>Without your consent</strong> these tools store nothing on your device and read nothing from it — the Product Hunt badge further down is the one exception, and it is described there. Measurement still happens, but without recognition: {google ? "the Google tag sends a shortened IP address, the page viewed, device and browser, and the ad click identifier from the address bar. " : ""}{product ? "PostHog then runs with no storage on your device at all — the events of one visit hang together only for as long as the tab is open, and on your next visit you are an unknown person. " : ""}What is reported is that the download page <code>/danke</code> was opened. The legal basis is Art. 6(1)(f) GDPR; our legitimate interest is knowing what we are paying for advertising for and where this page fails. You may object under Art. 21 GDPR.</p>
    <p><strong>With your consent</strong> {storerPhrase} may additionally set and read cookies and connect your visits to one another{product ? "; PostHog keeps its identifier under the name ph_…_posthog in your browser’s local storage and in a cookie of the same name" : ""}. The legal basis is § 25(1) TDDDG for the storage on your device and Art. 6(1)(a) GDPR for the processing. Your decision sits in your browser&apos;s local storage under <code>witness.consent</code>; you can change it at any time through <em>Cookie settings</em> in the footer of every page, with effect for the future.{product ? " Withdraw it and PostHog’s identifier is deleted, and measurement continues without storage." : ""}</p>
    <p><strong>What is not processed</strong>: anything from the app. No audio, no transcript, no vocabulary, none of the applications you dictate into. The app carries none of these tags, and the events in section 4a go to our own service and not to Google{product ? ". The app never calls PostHog itself; the service passes the events on, as section 5 describes" : ""}.</p>
    <p><strong>Retention</strong>: {retentions}.</p>
    <p><strong>Third country</strong>: {google ? "Google also processes data in the United States. This rests on the European Commission’s standard contractual clauses and on the adequacy decision for the EU-US Data Privacy Framework, under which Google LLC is certified. " : ""}{product ? "PostHog stores this site’s events in the European Union; its parent company PostHog, Inc. is in the United States, and any transfer there rests on the European Commission’s standard contractual clauses. " : ""}Access by US authorities cannot be ruled out.</p>
    </> : <p>This website currently loads <strong>no analytics, advertising or tracking scripts</strong> and sets <strong>no cookies</strong>. There is therefore no consent banner either: there would be nothing to consent to.</p>}
    <p><strong>One image from a third-party server</strong>: the trust strip on the home page carries the <strong>Product Hunt</strong> badge. It is not hosted by us but loaded from <code>api.producthunt.com</code>, so that the vote count on it is the current one. Your browser fetches it as the page loads; Product Hunt thereby learns the connection data of that request — IP address, time, browser, and the page it was requested from — and sets one Cloudflare cookie (<code>__cf_bm</code>, roughly half an hour) to fend off automated requests. The provider is Product Hunt, Inc. in the United States; their privacy policy applies, and access by authorities there cannot be ruled out. The legal basis is Art. 6(1)(f) GDPR; our legitimate interest is to show the product&apos;s rating where it was given. You may object under Art. 21 GDPR. The badge measures nothing, does not recognise you, and learns nothing about your visit beyond that single request.</p>
    <p><strong>A discount through a partner&apos;s link</strong>: if you open this site through the link of a partner we have agreed a discount code with (for example <code>?ref=tamara</code>), it sets the cookie <code>witness_offer</code>. It holds the partner&apos;s name only, no identifier, and expires when the offer ends. When you later open the payment page from the app, the way there runs through <code>witnessmac.com/buy</code>: our server reads the cookie and fills the code in on Stripe&apos;s payment page for you. Stripe thereby learns which code was used, exactly as if you had typed it, and that is what decides what the partner receives from us. The cookie is not used to measure your visit. The legal basis is § 25(2) no. 2 TDDDG, because the discount you opened the site with cannot reach the payment page without it, and Art. 6(1)(b) GDPR. You can delete it in your browser at any time; you then type the code on the payment page yourself.</p>
    <p>Apart from that, the site embeds no fonts, maps or videos from third-party servers.</p>
    <p>It is served by <strong>Cloudflare</strong> (processor). When you load a page, the infrastructure processes the technically necessary connection data — IP address, time, requested address, amount of data transferred, status code and user agent — in order to deliver the page and keep the service safe from attack. The legal basis is Art. 6(1)(f) GDPR; the legitimate interest is the secure and functioning operation of the website. This connection data is not combined into profiles and not linked with other data.</p>

    <h2>9. Speech models and local meeting notes</h2>
    <p>The first model is downloaded during setup. In Settings or the optional final setup step you can choose Whisper large-v3 turbo (about 1.64 GB), Whisper large-v3 (about 3.20 GB), Parakeet Ultra (about 632 MB), or Parakeet TDT v3 (about 483 MB). They differ in speed, languages and recognition; a larger model is not necessarily more accurate. The selected model serves Dictation and Notetaker. Downloading another model leaves the current one working; a completed choice is applied after a restart and local preparation.</p>
    <p>Model files come from the public Hugging Face repositories <code>argmaxinc/whisperkit-coreml</code>, <code>FluidInference/parakeet-ultra-coreml</code> and <code>FluidInference/parakeet-tdt-0.6b-v3-coreml</code>, including file/CDN redirects. Requests contain the public repository, revision and file path, IP address and ordinary HTTP/TLS connection metadata. No installation ID, selected languages, audio, transcript, clipboard or application contents are sent. The purpose is model delivery; the legal basis remains Art. 6(1)(b) GDPR. We keep no server request logs for these downloads. Hugging Face and its delivery infrastructure control their own log retention under <a href="https://huggingface.co/privacy" rel="noreferrer">Hugging Face’s privacy policy</a>; no fixed deletion period for these requests is published.</p>
    <p>Downloaded model files stay on your Mac until removed. You can move an inactive model to Trash in Settings; completed files can be reused after a cancelled download. macOS manages a separate compilation cache. Local preferences retain the active model, a completed pending choice and a preparation marker until replaced, cancelled, preparation completes or app data is removed. Download and ready notifications are local macOS notifications and contain only the model name and status.</p>
    <p><strong>Notetaker is a demo.</strong> Speaker separation is still being improved and speaker labels may be inaccurate. Its diarization model is bundled with the app and runs locally. A meeting note is created only after you start one; discovery and suggestions do not start recording. Audio and speaker embeddings remain in memory. The transcript, timestamps, speaker labels, local risk evidence and manual corrections are saved in <code>~/Library/Application Support/Witness/Meetings</code> until you permanently delete the note. Deletion cannot be undone. No audio is saved, no participant identities are imported, and none of this content is uploaded. Anyone you record must receive any required notice or consent; Witness does not notify them for you.</p>

    <h2>10. The six events that are not transmitted</h2>
    <p>The app builds fifteen events about setup and the licensing journey, such as installed, model ready, trial started and key requested. <strong>Nine of them are sent</strong>, and section 4a says exactly which and exactly what is in them. <strong>The other six are not transmitted</strong>: they are written to the local system log on your Mac and stay there.</p>
    <p>The type they are built from has no free-text field anywhere, so there is nothing a transcript could end up in even by accident. Any further change happens with a new row in the table in section 4 and a switch you can reach — not quietly.</p>
    <p>We collect no crash reports. macOS may offer to send Apple a report; that is between you and Apple, and this app neither reads it nor asks for it.</p>

    <h2>11. No automated decision-making</h2>
    <p>There is no automated decision-making, including profiling, within the meaning of Art. 22 GDPR.</p>

    <h2>12. Transfers to third countries</h2>
    <p>Cloudflare, Stripe, Resend, Amazon Web Services, Hugging Face{product ? ", PostHog" : ""} and Google (Gmail, and where consent is given Analytics and Ads) are companies established in, or with a parent company in, the United States. Even where the data is stored in the EU — for us, the licence table in Cloudflare&apos;s Eastern Europe region and mail delivery through Ireland — access from a third country cannot be ruled out. We base such transfers on the European Commission&apos;s standard contractual clauses and, where the provider concerned is certified under it, on the adequacy decision for the EU-US Data Privacy Framework.</p>

    <h2>13. Your rights</h2>
    <ul>
      <li><strong>Access</strong> to the data stored about you (Art. 15 GDPR)</li>
      <li><strong>Rectification</strong> of inaccurate data (Art. 16 GDPR)</li>
      <li><strong>Erasure</strong> (Art. 17 GDPR)</li>
      <li><strong>Restriction</strong> of processing (Art. 18 GDPR)</li>
      <li><strong>Data portability</strong> (Art. 20 GDPR)</li>
      <li><strong>Objection</strong> to processing based on legitimate interests (Art. 21 GDPR)</li>
      <li><strong>Withdrawal of consent</strong> with effect for the future (Art. 7(3) GDPR)</li>
    </ul>
    <p>An e-mail to <a href="mailto:hallo@witnessmac.com">hallo@witnessmac.com</a> is enough. There is no form and no account you would have to sign into for it.</p>
    <p><strong>Erasure, and what it means</strong>: on request, your record in the activation service is deleted; only an anonymised order row is kept where an invoice requires it. The consequence matters, because it cannot be undone: no further key can be issued for that address, so a Mac you later replace cannot be activated. Keys already on your Macs keep working — they are verified on the Mac, against a signature, with no connection.</p>

    <h2>14. Right to complain</h2>
    <p>You can complain to a data protection supervisory authority. The one responsible for us is the Czech Office for Personal Data Protection, Úřad pro ochranu osobních údajů, Pplk. Sochora 27, 170 00 Praha 7, <a href="https://uoou.gov.cz" rel="noreferrer">uoou.gov.cz</a>. You can also go to the authority where you live or work.</p>

    <h2>15. Whether you have to provide anything</h2>
    <p>You are not obliged to give us data. Without an e-mail address, however, no trial or licence key can be issued and delivered, because the licence is bound to that address; without a device identifier, the two-Mac limit could not be enforced.</p>

    <h2>16. Children</h2>
    <p>The product is not directed at children and asks nothing about age.</p>

    <h2>17. Changes to this policy</h2>
    <p>The table in section 4 is the promise. If a future version sends something that is not in it, this policy is changed <em>before</em> that version is published — and the app&apos;s request stays exactly as wide as this policy reaches.</p>
    <p>What that means for the contract is in the <Link href={legalPaths.en.terms}>Terms and Licence</Link>.</p>
  </LegalShell>;
}
