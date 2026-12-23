import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);
// Every route a buyer can reach from the footer, in both languages. Listing
// them once is what keeps a new legal page from shipping unlinked from the
// other four -- and keeps the two sets the same size, which is the cheapest
// way to notice that a document was translated and then forgotten.
// Shaped like a real PostHog project key, because `analytics.ts` refuses
// anything that is not: a test that configures an invalid key would assert
// that the policy stays silent and pass for the wrong reason.
const TEST_POSTHOG_KEY = "phc_Ab3kQ9zR7mT2wX5vY8nL4jH6gD1sF0pC9eU";

const legalRoutes = ["/agb", "/widerruf", "/datenschutz", "/impressum", "/lizenzen"];
const legalRoutesEn = ["/en/terms", "/en/cancellation", "/en/privacy", "/en/legal-notice", "/en/licences"];
const comparisonPaths = [
  "/vergleich",
  "/vergleich/mac-diktierfunktion",
  "/vergleich/wispr-flow-alternative",
  "/vergleich/superwhisper-alternative",
  "/vergleich/sprecho-alternative",
  "/vergleich/voiceink-vs-witness",
  "/vergleich/macwhisper-alternative",
  "/vergleich/diktiersoftware-mac-dsgvo",
  "/vergleich/ki-spracherkennung",
];
// The German list is written out by hand on purpose: it is the expected
// inventory, so a page that silently disappears from the data fails here.
// English pages are read from the data instead, which is how the first one
// got tested the moment it was added.
const { comparisonPaths: allComparisonPaths } = await import("../app/_data/comparisons.ts");
const englishComparisonPaths = allComparisonPaths().filter((path) => path.startsWith("/en/"));

async function render(path = "/", headers = {}, origin = "http://localhost") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${Math.random()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`${origin}${path}`, { headers: { accept: "text/html", ...headers } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the complete German landing page in the required order", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();

  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.equal(response.headers.get("content-security-policy"), "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'");
  assert.equal(response.headers.get("strict-transport-security"), "max-age=31536000");
  assert.equal(response.headers.get("permissions-policy"), "camera=(), geolocation=(), microphone=()");
  assert.match(html, /Diktieren statt tippen/);
  assert.match(html, /Mit Hinweis, wo ein zweiter Blick lohnt/);
  // Most ad visitors searched for the built-in "Diktierfunktion". The hero has
  // to answer it, and point at the comparison that carries the sources.
  assert.match(html, /Und die Diktierfunktion vom Mac\?/);
  assert.match(html, /€99/);
  assert.match(html, /€49/);
  // The annual price also as a monthly figure: €49 / 12, never rounded down.
  assert.match(html, /€4,08 im Monat, jährlich abgerechnet/);
  // Four copies of one download: header, hero, pricing, closing section. The
  // header copy is the one on screen on a laptop, where the hero's sits
  // below the fold or under the consent banner.
  assert.equal((html.match(/<a[^>]+href="\/danke\?download=auto"[^>]*>[\s\S]*?Für Mac kostenlos testen<\/a>/g) ?? []).length, 4);
  const header = html.match(/<header class="site-header-wrap[\s\S]*?<\/header>/)?.[0] ?? "";
  assert.match(header, /<a[^>]+href="\/danke\?download=auto"[^>]*data-cta="header"[^>]*>[\s\S]*?Für Mac kostenlos testen<\/a>/);
  // The button says what it gives, and the price says it again next to the price:
  // three of ten Mac visitors from the ads opened the pricing section and left.
  assert.match(html, /13 Tage kostenlos, ohne Kreditkarte/);
  // One landing, one call to action: the hero offers the download and nothing competing with it.
  const hero = html.match(/<section class="hero[\s\S]*?<\/section>/)?.[0] ?? "";
  assert.equal((hero.match(/class="button/g) ?? []).length, 1, "hero must hold exactly one CTA");
  // The campaign buys `spracherkennung` and `sprache zu text`; the page has to say both.
  assert.match(html, /<title>[^<]*Spracherkennung für den Mac[^<]*<\/title>/);
  assert.match(hero, /Sprache zu Text/);
  assert.match(hero, /<a class="built-in-link" href="\/vergleich\/mac-diktierfunktion">Vergleich mit Quellen<\/a>/);
  // The animation answers a click; the hint with its download link is only
  // rendered after one, so the hero still ships a single button.
  assert.match(hero, /class="demo-tryable"/);
  assert.doesNotMatch(hero, /demo-try-hint/);
  // The hero animation: a sentence with "ähm", cleaned, written into a mail.
  // Only the interjections the app's cleanup removes may vanish in it.
  assert.match(hero, /class="hd-word hd-filler"[^>]*><span class="hd-filler-text">Ähm<\/span>/);
  // The sentence lands unmarked; the mark lives in the review panel, opened
  // from the menu bar, as in the app.
  assert.match(hero, /class="hd-clean">Kurzes Update aus dem Call\. Das Meeting am Donnerstag hätte auch eine Mail sein können\./);
  assert.match(hero, /class="hd-review"[\s\S]*?<mark>Donnerstag<\/mark>/);
  assert.match(hero, /1 markiertes Fragment prüfen/);
  assert.match(html, /nicht öffentlich dokumentiert/);
  assert.match(html, /Die vollständige Datenschutzerklärung lesen/);
  assert.match(html, /UI-Prototyp/);
  assert.match(html, /Roh-Transkript · nach dem Einfügen/);
  assert.match(html, /Die ersten drei Tage ab deiner ersten erfolgreichen Diktierung fragen nach nichts/);
  assert.match(html, /\$15 Monat \/ \$144 Jahr/);
  assert.match(html, /\$25 \/ \$39 \/ \$49 einmalig/);
  assert.doesNotMatch(html, /€15 Monat|\$29–69/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/);
  assert.doesNotMatch(html, />\s*(?:ohne|kein) Abo\s*</i);

  const anchors = ["funktion", "verifikation", "datenschutz", "vergleich", "preis", "faq"];
  const positions = anchors.map((id) => html.indexOf(`id="${id}"`));
  assert.ok(positions.every((position) => position >= 0));
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
  assert.deepEqual(
    [...html.matchAll(/data-section="(S\d+)"/g)].map((match) => match[1]),
    Array.from({ length: 11 }, (_, index) => `S${index + 1}`),
  );
});

test("scopes the no-storage promise to the measurement tools, because the badge is not one", async () => {
  // The badge loads an image from api.producthunt.com, and that response sets a
  // Cloudflare __cf_bm cookie whatever the reader answers here -- before they
  // have answered at all. An unqualified "nothing is stored" in the banner
  // would be a promise the page breaks 700px further down, so each locale has
  // to say whose storage it is talking about. The banner is client-only and
  // never reaches the server HTML, so this reads the copy where it is written.
  const copy = await readFile(new URL("app/_data/consentCopy.ts", projectRoot), "utf8");
  const scoped = [
    ["de", "speichern diese Dienste nichts auf deinem Ger\u00e4t", "wird nichts gespeichert"],
    ["en", "these services store nothing on your device", "decline and nothing is stored"],
    ["ru", "\u044d\u0442\u0438 \u0441\u0435\u0440\u0432\u0438\u0441\u044b \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u044e\u0442", "\u043f\u0440\u0438 \u043e\u0442\u043a\u0430\u0437\u0435 \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u0435\u0442\u0441\u044f"],
    ["uk", "\u0446\u0456 \u0441\u0435\u0440\u0432\u0456\u0441\u0438 \u043d\u0456\u0447\u043e\u0433\u043e \u043d\u0435 \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u044e\u0442\u044c", "\u0437\u0430 \u0432\u0456\u0434\u043c\u043e\u0432\u0438 \u043d\u0456\u0447\u043e\u0433\u043e \u043d\u0435 \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u0454\u0442\u044c\u0441\u044f"],
  ];
  for (const [locale, required, forbidden] of scoped) {
    assert.ok(copy.includes(required), `the ${locale} banner must scope the promise: ${required}`);
    assert.ok(!copy.includes(forbidden), `the ${locale} banner must not promise more than it keeps: ${forbidden}`);
  }
  // Section 8 of both policies makes the same promise, and names the exception.
  for (const route of ["/datenschutz", "/en/privacy"]) {
    const html = await (await render(route)).text();
    assert.doesNotMatch(html, /(Einwilligung<\/strong> wird nichts auf deinem|consent<\/strong> nothing is stored on your)/, route);
    assert.match(html, /Product Hunt/, route);
  }
});

test("carries the live Product Hunt badge on every locale, in the two neutral themes", async () => {
  const pages = await Promise.all(["/", "/en", "/ru", "/uk"].map(async (path) => [path, await (await render(path)).text()]));
  for (const [path, html] of pages) {
    const strip = html.match(/<aside class="trust-strip[\s\S]*?<\/aside>/)?.[0] ?? "";
    assert.match(strip, /href="https:\/\/www\.producthunt\.com\/products\/witness-for-mac\?embed=true(&amp;|&)utm_source=badge-featured/, path);
    assert.match(strip, /rel="noopener noreferrer"/, path);
    // Loaded from Product Hunt so the vote count is the live one, and so the
    // badge becomes "FEATURED ON" after the launch without a deploy. A copy in
    // `public/` would freeze whatever number it was fetched on.
    const sources = [...strip.matchAll(/<img[^>]+src="([^"]+)"/g)].map((match) => match[1].replaceAll("&amp;", "&"));
    assert.equal(sources.length, 2, path);
    for (const source of sources) {
      assert.match(source, /^https:\/\/api\.producthunt\.com\/widgets\/embed-image\/v1\/featured\.svg\?post_id=1258517&theme=/, path);
      // A cache-buster would refetch the badge on every view without making the
      // count any fresher than the response Product Hunt already serves.
      assert.doesNotMatch(source, /[?&]t=/, path);
    }
    // Their `light` badge is drawn in Product Hunt coral, a shade off the
    // page's own accent sitting next to it; `dark` and `neutral` are the two
    // that carry no coral at all.
    assert.deepEqual(sources.map((source) => source.split("theme=")[1]), ["dark", "neutral"], path);
    // The two images are one badge; the accessible name belongs to the link.
    assert.equal((strip.match(/alt=""/g) ?? []).length, 2, path);
    assert.match(strip, /aria-label="[^"]*Product Hunt[^"]*"/, path);
  }
  // The badge makes the landing page call a third party on load. Both policies
  // have to name it, or the page and the policy disagree.
  const policies = await Promise.all([render("/datenschutz"), render("/en/privacy")].map(async (pending) => (await pending).text()));
  for (const html of policies) assert.match(html, /Product Hunt/);
});

test("renders the English variant and reciprocal language links", async () => {
  const [deResponse, enResponse, unrelatedResponse] = await Promise.all([render("/"), render("/en"), render("/enough")]);
  const [deHtml, enHtml, unrelatedHtml] = await Promise.all([deResponse.text(), enResponse.text(), unrelatedResponse.text()]);
  assert.equal(enResponse.status, 200);
  assert.match(enHtml, /<html lang="en">/i);
  assert.match(enHtml, /Dictate instead of typing/);
  assert.match(enHtml, /With a nudge where a second look pays off/);
  assert.match(enHtml, /<a class="built-in-link" href="\/en\/guides\/mac-dictation">Comparison with sources<\/a>/);
  assert.match(enHtml, /could have been an email\./);
  // Each page mixes languages the way its reader does.
  assert.match(enHtml, /Schönen Feierabend!/);
  // The English ad group buys `speech to text` and `voice to text`.
  assert.match(enHtml, /<title>[^<]*Speech to text for Mac[^<]*<\/title>/);
  assert.match(enHtml, /Voice to text app for Mac/);
  assert.match(enHtml, /<header class="site-header-wrap[\s\S]*?href="\/danke\?lang=en&amp;download=auto"[^>]*data-cta="header"[\s\S]*?<\/header>/);
  assert.match(enHtml, /UI prototype/);
  assert.match(enHtml, /€14,000/);
  assert.match(enHtml, /German/);
  assert.match(enHtml, /All languages/);
  assert.match(enHtml, /The first three days after your first successful dictation ask for nothing/);
  assert.match(enHtml, /href="\/"/i);
  assert.match(enHtml, /hreflang="de"/i);
  assert.match(deHtml, /href="\/en"/i);
  assert.match(unrelatedHtml, /<html lang="de">/i);
});

test("renders the Russian and Ukrainian variants with their own languages and reciprocal links", async () => {
  const [ruResponse, ukResponse] = await Promise.all([render("/ru"), render("/uk")]);
  const [ruHtml, ukHtml] = await Promise.all([ruResponse.text(), ukResponse.text()]);

  assert.equal(ruResponse.status, 200);
  assert.match(ruHtml, /<html lang="ru">/i);
  assert.match(ruHtml, /Диктуй, а не печатай/);
  assert.match(ruHtml, /И подсказка, где стоит перепроверить/);
  assert.match(ruHtml, /Короткий update после call\. Этот meeting в четверг мог быть просто email\./);
  assert.match(ruHtml, /14 000 €/);
  // The Russian page leads with the language its reader actually speaks, ticked.
  assert.match(ruHtml, /class="active">Русский/);
  assert.match(ruHtml, /Русский и английский в одном предложении/);
  assert.match(ruHtml, /href="\/danke\?lang=ru&amp;download=auto"/i);

  assert.equal(ukResponse.status, 200);
  assert.match(ukHtml, /<html lang="uk">/i);
  assert.match(ukHtml, /Диктуй, а не друкуй/);
  assert.match(ukHtml, /І підказка, де варто перевірити/);
  assert.match(ukHtml, /Короткий update після call\. Цей meeting у четвер міг бути просто email\./);
  assert.match(ukHtml, /class="active">Українська/);
  assert.match(ukHtml, /href="\/danke\?lang=uk&amp;download=auto"/i);

  // Every locale offers the other three. Russian and Ukrainian readers have no
  // legal set of their own, and get the English one rather than a German
  // withdrawal instruction they cannot read.
  for (const [html, others] of [[ruHtml, ["de", "en", "uk"]], [ukHtml, ["de", "en", "ru"]]]) {
    for (const other of others) assert.match(html, new RegExp(`hreflang="${other}"`, "i"), other);
    assert.match(html, /href="\/en\/legal-notice" hreflang="en"/i);
    assert.doesNotMatch(html, /href="\/impressum"/i, "no locale may be sent to a document in a third language");
  }
});

test("serves the thank-you flow in Russian and Ukrainian", async () => {
  const [ruResponse, ukResponse] = await Promise.all([render("/danke?lang=ru"), render("/danke?lang=uk")]);
  const [ruHtml, ukHtml] = await Promise.all([ruResponse.text(), ukResponse.text()]);

  assert.match(ruHtml, /<html lang="ru">/i);
  assert.match(ruHtml, /Ключ ты забираешь в приложении/);
  assert.match(ruHtml, /Настройки → Лицензия/);
  assert.match(ruHtml, /Универсальный доступ/);
  assert.match(ruHtml, /noindex/i);

  assert.match(ukHtml, /<html lang="uk">/i);
  assert.match(ukHtml, /Ключ ти забираєш у застосунку/);
  assert.match(ukHtml, /Налаштування → Ліцензія/);
  assert.match(ukHtml, /Універсальний доступ/);
});

test("never asks for an address, and says where the key comes from instead", async () => {
  // The site has no lead. `docs/GTM.md` records the decision: a key names a
  // Mac, a browser does not know which Mac it is, and a form that collects an
  // address nothing can act on is the state production actually shipped in --
  // a field that discarded what was typed under a page promising a key by
  // mail. So the page hands over a file and names the trade, and the address
  // is asked for once, in the app, where it can be answered with a key.
  const response = await render("/danke?preview=1");
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.doesNotMatch(html, /<form[^>]+method="post"/i);
  assert.doesNotMatch(html, /name="email"/);
  assert.doesNotMatch(html, /Wo diktierst du am meisten/);
  assert.doesNotMatch(html, /Trag deine Adresse ein/);
  // Nor may it ask a question it gives no way to answer.
  assert.doesNotMatch(html, /Wohin sollen wir deinen Lizenzschlüssel schicken/);

  assert.match(html, /Deinen Schlüssel holst du in der App/);
  // Why the key is worth having, in the numbers the app enforces:
  // `EntitlementPolicy.ungatedDuration` is three days and the trial key adds
  // ten. A page that names the key without naming the trade is the page this
  // assertion exists to stop shipping.
  assert.match(html, /[Dd]rei Tage/);
  assert.match(html, /dreizehn/);
  assert.match(html, /Einstellungen → Lizenz/);
  assert.match(html, /Der Download ist gerade nicht erreichbar/);
  assert.match(html, /noindex/i);
  assert.match(html, /href="\/impressum"/i);
  assert.match(html, /href="\/widerruf"/i);
  assert.doesNotMatch(html, /DOWNLOAD_URL/);
});

test("keeps query locale isolated and renders English download metadata", async () => {
  const [landingResponse, thanksResponse] = await Promise.all([
    render("/?lang=en"),
    render("/danke?lang=en"),
  ]);
  const [landingHtml, thanksHtml] = await Promise.all([landingResponse.text(), thanksResponse.text()]);
  assert.match(landingHtml, /<html lang="de">/i);
  assert.match(landingHtml, /Diktieren statt tippen/);
  assert.match(thanksHtml, /<html lang="en">/i);
  assert.match(thanksHtml, /You get your key inside the app/);
  assert.match(thanksHtml, /Install Witness and request your licence key/);
  assert.match(thanksHtml, /Settings → Licence/);
});

test("serves the legal pages, and no longer calls any of them a draft", async () => {
  // Each page states what it is. None of them may still say "Entwurf": the
  // product is on sale, and a text that calls itself unfinished beside a price
  // is the site telling a buyer not to rely on the terms they just agreed to.
  const notices = new Map([
    ["/impressum", /Anbieterangaben vollständig/],
    ["/agb", /Diese Bedingungen beschreiben das Produkt, das tatsächlich verkauft wird/],
    ["/widerruf", /Diese Belehrung gilt für Verbraucher/],
    ["/datenschutz", /aus dem Code geschrieben/],
    ["/lizenzen", /Witness steht auf fremder Arbeit/],
    ["/en/legal-notice", /Provider details complete/],
    ["/en/terms", /This English text applies to purchases made in English/],
    ["/en/cancellation", /This instruction is for consumers/],
    ["/en/privacy", /written from the code, not from an intention/],
    ["/en/licences", /Witness stands on other people/],
  ]);
  const updatedPages = new Set(["/lizenzen", "/en/licences"]);
  // On 4 October the privacy pages gained the partner-discount cookie, and the
  // terms, imprint and privacy pages stopped calling Stripe the merchant of record.
  const privacyPages = new Set(["/agb", "/impressum", "/datenschutz", "/en/terms", "/en/legal-notice", "/en/privacy"]);
  // On 5 October the two privacy policies gained the six setup events and the
  // passing of all nine on to PostHog; the other legal pages did not change.
  const funnelPages = new Set(["/datenschutz", "/en/privacy"]);
  // On 20 October the terms, the withdrawal instruction and the privacy
  // policies gained the introductory offer, the thirty-day key, the daily
  // update check and the cancellation button.
  const paidEntryPages = new Set(["/agb", "/en/terms"]);
  // On 21 October the two privacy policies gained the six service events, and the
  // withdrawal instruction stopped claiming a declaration on the paid-entry page.
  const analyticsPages = new Set(["/datenschutz", "/en/privacy", "/widerruf", "/en/cancellation"]);
  const fileDisclosurePages = new Set(["/agb", "/en/terms", "/datenschutz", "/en/privacy"]);
  for (const [routes, counterparts] of [[legalRoutes, legalRoutesEn], [legalRoutesEn, legalRoutes]]) {
    for (const [index, route] of routes.entries()) {
      const modelReleasePages = new Set(["/agb", "/en/terms", "/datenschutz", "/en/privacy", "/lizenzen", "/en/licences"]);
      const [date, month, monthDe] = fileDisclosurePages.has(route)
        ? ["22", "November", "November"]
        : modelReleasePages.has(route)
        ? ["17", "November", "November"]
        : analyticsPages.has(route)
        ? ["21", "October", "Oktober"]
        : paidEntryPages.has(route)
        ? ["20", "October", "Oktober"]
        : funnelPages.has(route)
        ? ["5", "October", "Oktober"]
        : privacyPages.has(route) ? ["4", "October", "Oktober"] : [updatedPages.has(route) ? "24" : "5", "September", "September"];
      const stamp = route.startsWith("/en/")
        ? new RegExp(`Last updated: ${date} ${month} 2026`)
        : new RegExp(`Stand: ${date}\\. ${monthDe} 2026`);
      const response = await render(route);
      assert.equal(response.status, 200, route);
      const html = await response.text();
      assert.match(html, notices.get(route), route);
      assert.doesNotMatch(html, /ist ein Entwurf|noch zu ergänzen|vor dem ersten Verkauf/, route);
      assert.match(html, stamp, route);
      for (const other of routes) assert.match(html, new RegExp(`href="${other}"`), `${route} must link ${other}`);
      // And the same document in the other language, which is the one link a
      // reader who cannot read this page needs.
      assert.match(html, new RegExp(`href="${counterparts[index]}"`), `${route} must link ${counterparts[index]}`);
      assert.match(html, /mailto:hallo@witnessmac\.com/);
    }
  }

  const impressum = await (await render("/impressum")).text();
  for (const detail of ["Ihor Skakovskyi", "Ostrovsk", "150 00 Praha 5", "17328691", "420 607 643 905"]) {
    assert.ok(impressum.includes(detail), `the Impressum must name ${detail}`);
  }

  // Deliberately absent. A Czech natural person's DIČ is built from their
  // birth number, so publishing it publishes that; Czech disclosure duty asks
  // for the name, the seat and the IČO, and the imprint says why there is no
  // VAT id: the provider is not a VAT payer.
  assert.doesNotMatch(impressum, /DIČ|CZ686026225/);

  // Removed on purpose: a 30-day guarantee was promised on every locale of the
  // landing page while the document that had to define it said it did not yet,
  // and the checkout said nothing at all. The statutory right of withdrawal is
  // unaffected and is what `/widerruf` still has to spell out.
  for (const route of ["/", "/en", "/ru", "/uk", "/widerruf"]) {
    const html = await (await render(route)).text();
    assert.doesNotMatch(html, /Geld zurück|money-back|Возврат денег|Повернення грошей/, route);
  }

  // The product ships. No visitor-facing route may still call it a preview --
  // the download button hands over a signed, notarized build, and a page that
  // says otherwise beside a price is the site arguing with itself.
  // Every comparison route, listed from the data rather than by hand: naming
  // them here is how one of them kept its "Private Vorschau" row through a
  // sweep that had already passed.
  const { comparisonSlugs } = await import("../app/_data/comparisons.ts");
  const routes = ["/", "/en", "/ru", "/uk", "/vergleich", ...comparisonSlugs.map((slug) => `/vergleich/${slug}`), ...englishComparisonPaths];
  for (const route of routes) {
    const html = await (await render(route)).text();
    assert.doesNotMatch(html, /Vorschau|private preview|превью|прев'ю|\bMVP\b|\bLaunch\b|(?<![\p{L}])запуску(?![\p{L}])|planned/iu, route);
  }

  const llmsResponse = await render("/llms.txt");
  assert.equal(llmsResponse.status, 200);
  assert.match(llmsResponse.headers.get("content-type") ?? "", /^text\/plain/i);
  const llms = await llmsResponse.text();
  assert.match(llms, /^# Witness\n/);
  assert.match(llms, /local-first dictation utility/);
  assert.match(llms, /speech recognition and text processing run on the Mac/i);
  // The site sells a signed build. Nothing on it may call the product a
  // preview or its prices planned, in any of the four locales.
  assert.doesNotMatch(llms, /preview|planned/i);
  assert.equal(llms.trim().split(/\n\n+/).length, 6);
  assert.match(llms, /Notetaker is a demo/);
  assert.match(llms, /Parakeet supports 25 European languages/);
});

test("keeps ES IT and FR purchase documents in the published English legal set", async () => {
  const sets = [
    {
      start: "/es/start",
      localTerms: "/es/condiciones",
      termsLabel: /Condiciones \(EN\)/,
      withdrawalLabel: /Desistimiento \(EN\)/,
    },
    {
      start: "/it/start",
      localTerms: "/it/condizioni",
      termsLabel: /Condizioni \(EN\)/,
      withdrawalLabel: /Recesso \(EN\)/,
    },
    {
      start: "/fr/start",
      localTerms: "/fr/conditions",
      termsLabel: /Conditions \(EN\)/,
      withdrawalLabel: /Rétractation \(EN\)/,
    },
  ];

  for (const set of sets) {
    const checkout = await (await render(set.start)).text();
    assert.match(checkout, /href="\/en\/terms"/, `${set.start} uses the English terms`);
    assert.match(checkout, /href="\/en\/cancellation"/, `${set.start} uses the English withdrawal text`);
    assert.match(checkout, set.termsLabel);
    assert.match(checkout, set.withdrawalLabel);
    assert.doesNotMatch(checkout, new RegExp(`href="${set.localTerms}"`), `${set.start} must not imply that a localized legal set exists`);
  }
});

test("states the business model the same way in the legal text and on the landing page", async () => {
  const agb = await (await render("/agb")).text();
  // The four things a buyer pays for, in the document that has to bind us to
  // them: the two prices, the two Macs, the trial, and what "lifetime" means.
  for (const claim of ["€99", "€49", "zwei von ihr genutzte Macs", "ersten drei Tage ab deinem ersten erfolgreichen Diktat oder fertigen Dateitranskript", "Version 1", "Zahlungsdienstleister", "nejsem plátce DPH", "tschechisches Recht"]) {
    assert.ok(agb.includes(claim), `the terms must state ${claim}`);
  }
  // "Lifetime" is a version, not a duration, and the terms must say so rather
  // than leave the landing page's "lebenslang" to mean whatever a reader hopes.
  assert.match(agb, /künftige Hauptversion \(2\.0\) ist ein neues Produkt/);

  const widerruf = await (await render("/widerruf")).text();
  assert.match(widerruf, /vierzehn Tagen ohne Angabe von Gründen/);
  assert.match(widerruf, /Muster-Widerrufsformular/);
  // The early-expiry clause is the whole reason a key can be delivered at once.
  // It is stated as a condition, because the consent it depends on is collected
  // at the checkout and not by this page.
  assert.match(widerruf, /Liegen sie nicht vor, bleibt dein Widerrufsrecht die vollen vierzehn Tage bestehen/);

  const datenschutz = await (await render("/datenschutz")).text();
  for (const recipient of ["Cloudflare", "Stripe", "Resend", "Hugging Face", "api.witnessmac.com"]) {
    assert.ok(datenschutz.includes(recipient), `the privacy policy must name ${recipient}`);
  }
  assert.match(datenschutz, /Die übrigen sechs werden nicht übertragen/);
  // The nine that do leave have to be named, and the way to stop them with
  // them. A policy that lists a transmission without its off switch is the
  // failure this assertion exists to catch.
  for (const event of [
    "installed", "model_download_started", "model_ready", "model_failed", "dictation_blocked_by_model",
    "microphone_denied", "trial_started", "activation_requested", "paywall_shown",
  ]) {
    assert.ok(datenschutz.includes(event), `the privacy policy must name the ${event} event`);
  }
  assert.match(datenschutz, /Einstellungen → Privatsphäre/);
  // With no measurement configured the policy has to say the site sets none.
  assert.match(datenschutz, /keine Cookies/);
  assert.doesNotMatch(datenschutz, /Google Analytics 4/);
  assert.doesNotMatch(datenschutz, /PostHog/);
  assert.match(datenschutz, /Úřad pro ochranu osobních údajů/);

  const lizenzen = await (await render("/lizenzen")).text();
  for (const holder of ["WhisperKit", "argmax", "OpenAI", "Apache-2.0"]) {
    assert.ok(lizenzen.includes(holder), `the attribution page must name ${holder}`);
  }
  // MIT is only satisfied by carrying the permission notice, not by naming it.
  assert.match(lizenzen, /Permission is hereby granted, free of charge/);

  for (const route of ["/", "/en", "/ru", "/uk"]) {
    const html = await (await render(route)).text();
    assert.doesNotMatch(html, /Funnel-Ereignisse|funnel events|событиями воронки|подіями воронки/, route);
    assert.doesNotMatch(html, /Entwurf|is currently a draft|черновиком|чернеткою/, route);
  }
});

test("the landing page tells the same truth about product events as the policy", async () => {
  // It did not, for a release. Section 4a of both policies described the three
  // events the app sends while the sales page in all four languages still said
  // they were built and never sent -- the false half being the half that sells.
  // A promise about what leaves a Mac may not be looser on the page that is
  // trying to talk somebody into installing it than in the document nobody
  // reads, so each locale asserts both halves: that the events are named, and
  // that the old denial cannot come back.
  const claims = {
    "/": { says: /neun (?:abschaltbare )?Ereignisse über Einrichtung und Test/, switch: /Einstellungen → Privatsphäre/, denies: /nicht gesendet|Mehr sendet die App nicht/ },
    "/en": { says: /nine (?:optional )?(?:events about setup and the trial|setup and trial events)/i, switch: /Settings → Privacy/, denies: /not sent|sends nothing else/ },
    "/ru": { says: /девять (?:отключаемых )?событий о настройке и триале/i, switch: /Настройках → Приватность/, denies: /не отправляются|не отправляет ничего/ },
    "/uk": { says: /дев['’]ять (?:вимикних )?подій про налаштування (?:і|й) тріал/i, switch: /Налаштуваннях → Приватність/, denies: /не надсилає нічого|не надсилаються/ },
  };

  for (const [route, claim] of Object.entries(claims)) {
    const html = await (await render(route)).text();
    assert.match(html, claim.says, route);
    assert.match(html, claim.switch, `${route} must say where the switch is`);
    assert.doesNotMatch(html, claim.denies, `${route} may not deny what the app sends`);
  }
});

test("the English legal set says the same thing as the German one", async () => {
  // A translation that quietly disagrees with the original is worse than no
  // translation: two buyers then have two different contracts and neither
  // knows it. These are the claims a disagreement would be expensive in.
  const terms = await (await render("/en/terms")).text();
  for (const claim of ["€99", "€49", "up to two Macs they use", "first three days from your first successful dictation or finished file transcript", "version 1 today", "payment service provider", "nejsem plátce DPH", "Czech law"]) {
    assert.ok(terms.includes(claim), `the English terms must state ${claim}`);
  }
  assert.match(terms, /future major version \(2\.0\) is a new product/);

  const cancellation = await (await render("/en/cancellation")).text();
  assert.match(cancellation, /fourteen days without giving any reason/);
  assert.match(cancellation, /Model withdrawal form/);
  assert.match(cancellation, /If those declarations were not made, your right of withdrawal runs the full fourteen days/);

  const privacy = await (await render("/en/privacy")).text();
  for (const recipient of ["Cloudflare", "Stripe", "Resend", "Hugging Face", "api.witnessmac.com"]) {
    assert.ok(privacy.includes(recipient), `the English privacy policy must name ${recipient}`);
  }
  assert.match(privacy, /The other six are not transmitted/);
  for (const event of [
    "installed", "model_download_started", "model_ready", "model_failed", "dictation_blocked_by_model",
    "microphone_denied", "trial_started", "activation_requested", "paywall_shown",
  ]) {
    assert.ok(privacy.includes(event), `the English privacy policy must name the ${event} event`);
  }
  assert.match(privacy, /Settings → Privacy/);
  assert.match(privacy, /no cookies/);
  assert.doesNotMatch(privacy, /Google Analytics 4/);
  assert.doesNotMatch(privacy, /PostHog/);
  assert.match(privacy, /Úřad pro ochranu osobních údajů/);

  const licences = await (await render("/en/licences")).text();
  for (const holder of ["WhisperKit", "argmax", "OpenAI", "Apache-2.0"]) {
    assert.ok(licences.includes(holder), `the English attribution page must name ${holder}`);
  }
  assert.match(licences, /Permission is hereby granted, free of charge/);

  // Both sets describe the same checkout. The declaration is made in the app,
  // because the payment page cannot ask -- and both pages have to say so, or
  // one of them is describing a product that does not exist.
  const [de, en] = await Promise.all([render("/widerruf"), render("/en/cancellation")].map(async (r) => (await r).text()));
  assert.match(de, /Kaufknöpfe tun nichts, solange nicht angekreuzt ist/);
  assert.match(en, /Buy buttons do nothing until it is ticked/);
});

test("declares the measurement it is configured for, in both languages, and asks before loading it", async () => {
  // The claim in section 8 is generated from the same environment the tag
  // reads. This is the assertion that stops the page describing a measurement
  // that is switched off -- or, worse, staying silent about one that is on.
  const originals = {
    GA4_MEASUREMENT_ID: process.env.GA4_MEASUREMENT_ID,
    ADS_CONVERSION_ID: process.env.ADS_CONVERSION_ID,
    ADS_DOWNLOAD_CONVERSION_LABEL: process.env.ADS_DOWNLOAD_CONVERSION_LABEL,
    POSTHOG_KEY: process.env.POSTHOG_KEY,
  };
  process.env.GA4_MEASUREMENT_ID = "G-TEST12345";
  process.env.ADS_CONVERSION_ID = "AW-123456789";
  process.env.ADS_DOWNLOAD_CONVERSION_LABEL = "abcdeFGHij_klm";
  process.env.POSTHOG_KEY = TEST_POSTHOG_KEY;
  try {
    const datenschutz = await (await render("/datenschutz")).text();
    assert.match(datenschutz, /Google Analytics 4/);
    assert.match(datenschutz, /Google Ireland Limited/);
    assert.match(datenschutz, /§ 25 Abs. 1 TDDDG/);
    assert.match(datenschutz, /witness.consent/);
    assert.doesNotMatch(datenschutz, /keine Cookies/);

    const privacy = await (await render("/en/privacy")).text();
    assert.match(privacy, /Google Analytics 4/);
    assert.match(privacy, /§ 25\(1\) TDDDG/);
    assert.doesNotMatch(privacy, /no cookies/);

    // Consent governs storage, not measurement, and the policy has to describe
    // that shape rather than a stricter one we do not run: both branches of
    // section 8 are named, and neither promises that declining stops the tag.
    assert.match(datenschutz, /Ohne deine Einwilligung/);
    // The policy names the event the site actually reports.
    assert.match(datenschutz, /Downloadseite/);
    assert.match(datenschutz, /Mit deiner Einwilligung/);
    assert.doesNotMatch(datenschutz, /passiert davon nichts/);
    assert.match(privacy, /Without your consent/);
    assert.match(privacy, /With your consent/);

    // PostHog is a processor in a second country with a second storage model,
    // so the paragraph may not reduce to naming it. These four are the claims
    // that make the disclosure worth reading: who, where, that the identifier
    // is optional, and that no replay is running.
    for (const claim of ["PostHog, Inc.", "EU Cloud", "Frankfurt am Main", "Session recording is switched off", "witnessmac.com/ingest"]) {
      assert.ok(privacy.includes(claim), `the English privacy policy must state ${claim}`);
    }
    // PostHog Cloud has no retention setting: a plan guarantees that data is
    // kept for a year, which is not a promise that it is deleted after one.
    // So the policies may state the criterion, and may not state a period.
    assert.match(privacy, /no automatic retention period to configure/);
    assert.doesNotMatch(privacy, /events in PostHog are deleted after \d+ months/);
    assert.match(datenschutz, /eine automatische Löschfrist bietet PostHog nicht an/);
    assert.doesNotMatch(datenschutz, /Ereignisse in PostHog werden nach \d+ Monaten gelöscht/);
    for (const claim of ["PostHog, Inc.", "EU Cloud", "Frankfurt am Main", "Sitzungsaufzeichnungen sind abgeschaltet", "witnessmac.com/ingest"]) {
      assert.ok(datenschutz.includes(claim), `the privacy policy must state ${claim}`);
    }
    // An entity that survives into the page is a string literal that was
    // written as if it were JSX text. It renders as itself, in a legal text.
    assert.doesNotMatch(datenschutz, /&apos;|&amp;apos;/);
    assert.doesNotMatch(privacy, /&apos;|&amp;apos;/);

    // The identifiers reach the browser, because the banner needs them once
    // the reader agrees; the conversion label is not a secret either.
    const danke = await (await render("/danke")).text();
    assert.ok(danke.includes("G-TEST12345"), "the thank-you page must carry the measurement id for the tag it may load");
    assert.ok(danke.includes(TEST_POSTHOG_KEY), "the thank-you page must carry the project key for the library it may load");
  } finally {
    for (const [key, value] of Object.entries(originals)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});

test("names PostHog on its own, without borrowing Google's paragraph", async () => {
  // PostHog first and Google later is a real order to arrive in: product
  // analytics costs nothing to start and the ad account is a decision. The
  // section then may not claim an ad measurement that is not running.
  const originals = {
    GA4_MEASUREMENT_ID: process.env.GA4_MEASUREMENT_ID,
    ADS_CONVERSION_ID: process.env.ADS_CONVERSION_ID,
    ADS_DOWNLOAD_CONVERSION_LABEL: process.env.ADS_DOWNLOAD_CONVERSION_LABEL,
    POSTHOG_KEY: process.env.POSTHOG_KEY,
  };
  delete process.env.GA4_MEASUREMENT_ID;
  delete process.env.ADS_CONVERSION_ID;
  delete process.env.ADS_DOWNLOAD_CONVERSION_LABEL;
  process.env.POSTHOG_KEY = TEST_POSTHOG_KEY;
  try {
    const datenschutz = await (await render("/datenschutz")).text();
    assert.match(datenschutz, /PostHog/);
    assert.doesNotMatch(datenschutz, /Google Analytics 4/);
    assert.doesNotMatch(datenschutz, /Conversion-Tag von Google Ads/);
    // The banner exists because PostHog may store something once agreed to.
    assert.doesNotMatch(datenschutz, /keine Cookies/);
    assert.match(datenschutz, /§ 25 Abs. 1 TDDDG/);

    const privacy = await (await render("/en/privacy")).text();
    assert.match(privacy, /PostHog/);
    assert.doesNotMatch(privacy, /Google Analytics 4/);
    assert.doesNotMatch(privacy, /Google Ads conversion tag/);
    assert.doesNotMatch(privacy, /no cookies/);
  } finally {
    for (const [key, value] of Object.entries(originals)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});

test("names only the measurement that is actually configured", async () => {
  // Ads without Analytics is the state the account reaches first, and the
  // policy may not name a product that is switched off.
  const originals = { GA4_MEASUREMENT_ID: process.env.GA4_MEASUREMENT_ID, ADS_CONVERSION_ID: process.env.ADS_CONVERSION_ID, ADS_DOWNLOAD_CONVERSION_LABEL: process.env.ADS_DOWNLOAD_CONVERSION_LABEL, POSTHOG_KEY: process.env.POSTHOG_KEY };
  delete process.env.GA4_MEASUREMENT_ID;
  delete process.env.POSTHOG_KEY;
  process.env.ADS_CONVERSION_ID = "AW-123456789";
  process.env.ADS_DOWNLOAD_CONVERSION_LABEL = "abcdeFGHij_klm";
  try {
    const datenschutz = await (await render("/datenschutz")).text();
    assert.match(datenschutz, /Conversion-Tag von Google Ads/);
    assert.doesNotMatch(datenschutz, /Google Analytics 4/);
    assert.doesNotMatch(datenschutz, /nach 14 Monaten/);

    const privacy = await (await render("/en/privacy")).text();
    assert.match(privacy, /Google Ads conversion tag/);
    assert.doesNotMatch(privacy, /Google Analytics 4/);
    assert.doesNotMatch(privacy, /PostHog/);
  } finally {
    for (const [key, value] of Object.entries(originals)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});

test("ignores measurement identifiers that are not shaped like identifiers", async () => {
  const original = process.env.GA4_MEASUREMENT_ID;
  process.env.GA4_MEASUREMENT_ID = "G-<script>alert(1)</script>";
  try {
    const datenschutz = await (await render("/datenschutz")).text();
    assert.match(datenschutz, /keine Cookies/);
    assert.doesNotMatch(datenschutz, /alert\(1\)/);
  } finally {
    if (original === undefined) delete process.env.GA4_MEASUREMENT_ID;
    else process.env.GA4_MEASUREMENT_ID = original;
  }
});

test("derives complete social metadata from a sanitized forwarded origin", async () => {
  const response = await render("/en", {
    "user-agent": "Twitterbot/1.0",
    "x-forwarded-host": "preview.example, internal.invalid",
    "x-forwarded-proto": "https, http",
  });
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /<link rel="canonical" href="https:\/\/preview\.example\/en"/i);
  assert.match(html, /hreflang="de" href="https:\/\/preview\.example"/i);
  assert.match(html, /property="og:url" content="https:\/\/preview\.example\/en"/i);
  assert.match(html, /name="twitter:image" content="https:\/\/preview\.example\/og\.png"/i);
});

test("rejects malformed forwarded values without failing metadata rendering", async () => {
  const response = await render("/", {
    host: "safe.example",
    "x-forwarded-host": "bad host, attacker.example",
    "x-forwarded-proto": "javascript, https",
  });
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /<link rel="canonical" href="https:\/\/safe\.example"/i);
  assert.doesNotMatch(html, /attacker\.example|javascript:/i);
});

// witnessmac.com and www.witnessmac.com are both bound to the worker, and the
// canonical, the hreflang set and the sitemap are all built from the host that
// asked. Without this redirect each host published a self-canonicalising copy
// of the site and Google indexed pages under both.
test("redirects www to the apex, keeping the path and the query", async () => {
  const response = await render("/vergleich/wispr-flow-alternative?ref=producthunt", {}, "https://www.witnessmac.com");
  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), "https://witnessmac.com/vergleich/wispr-flow-alternative?ref=producthunt");
  assert.equal(response.headers.get("strict-transport-security"), "max-age=31536000");
});

test("redirects the crawler's own routes on www as well", async () => {
  for (const path of ["/", "/en", "/sitemap.xml", "/robots.txt"]) {
    const response = await render(path, {}, "https://www.witnessmac.com");
    assert.equal(response.status, 301, path);
    assert.equal(response.headers.get("location"), `https://witnessmac.com${path === "/" ? "/" : path}`, path);
  }
});

test("serves the apex rather than redirecting it to itself", async () => {
  const response = await render("/", {}, "https://witnessmac.com");
  assert.equal(response.status, 200);
});

// http://witnessmac.com answered 200 with an http canonical, and Search Console
// counted three pages twice (12.12.2026). Plain http on either production host
// goes to https on the apex in one hop; local and preview hosts keep http.
test("redirects plain http on the production hosts to https on the apex in one hop", async () => {
  for (const origin of ["http://witnessmac.com", "http://www.witnessmac.com"]) {
    const response = await render("/vergleich/sprecho-alternative?ref=producthunt", {}, origin);
    assert.equal(response.status, 301, origin);
    assert.equal(response.headers.get("location"), "https://witnessmac.com/vergleich/sprecho-alternative?ref=producthunt", origin);
  }
  // A header claiming http on an https request must not redirect it to itself.
  const forwarded = await render("/en", { "x-forwarded-proto": "http" }, "https://witnessmac.com");
  assert.equal(forwarded.status, 200);
  assert.equal(forwarded.headers.get("location"), null);
});

test("leaves plain http alone on hosts other than production", async () => {
  const local = await render("/en");
  assert.equal(local.status, 200);
  const preview = await render("/en", { host: "preview.example", "x-forwarded-proto": "http" });
  assert.equal(preview.status, 200);
  assert.equal(preview.headers.get("location"), null);
});

// The redirect reads the host the request arrived on and never the forwarded
// header, which any caller may write: taking `www.` off an attacker's value
// would hand them an open redirect. Metadata still derives from the forwarded
// host, by the decision the two tests above record -- a canonical that is wrong
// for one caller costs nothing, a redirect sends a reader somewhere else.
test("ignores a forwarded www host rather than redirecting off-site", async () => {
  const response = await render("/", {
    host: "safe.example",
    "x-forwarded-host": "www.attacker.example",
  });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("location"), null);
});

// Friends with English, Russian and Ukrainian browsers opened witnessmac.com
// and got German: the root served German to everyone (27.10.2026). It now
// sends a person to their own language, and leaves alone every request that
// has to see the German page as it is.
const safari = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15";

test("sends a reader of the bare root to the home page in their browser's language", async () => {
  for (const [language, home] of [["en-US,en;q=0.9", "/en"], ["ru-RU,ru;q=0.9,en;q=0.8", "/ru"], ["uk-UA,uk;q=0.9", "/uk"], ["fr-FR,fr;q=0.9", "/en"]]) {
    const response = await render("/", { "user-agent": safari, "accept-language": language }, "https://witnessmac.com");
    assert.equal(response.status, 302, language);
    assert.equal(response.headers.get("location"), home, language);
    assert.equal(response.headers.get("cache-control"), "private, no-store", language);
    assert.match(response.headers.get("vary") ?? "", /accept-language/i, language);
  }
});

test("serves German at the root to German readers and says the root varies", async () => {
  for (const language of ["de-DE,de;q=0.9,en;q=0.8", "de-CH", "en;q=0.5,de;q=0.9"]) {
    const response = await render("/", { "user-agent": safari, "accept-language": language }, "https://witnessmac.com");
    assert.equal(response.status, 200, language);
    assert.match(response.headers.get("vary") ?? "", /accept-language/i, language);
  }
});

test("leaves ad clicks, campaign links, the switcher and crawlers on the German root", async () => {
  const english = { "user-agent": safari, "accept-language": "en-US,en;q=0.9" };
  const cases = [
    // A German ad lands German, and its click id stays in the entry URL.
    ["/?gclid=abc&gad_source=1&gad_campaignid=24239719366", english],
    ["/?utm_source=newsletter", english],
    ["/?ref=producthunt", english],
    // Picking DE in the switcher on /en must not bounce back to English.
    ["/", { ...english, referer: "https://witnessmac.com/en" }],
    ["/", { "accept-language": "en-US,en;q=0.9", "user-agent": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" }],
    ["/", { "accept-language": "en-US,en;q=0.9", "user-agent": "AdsBot-Google (+http://www.google.com/adsbot.html)" }],
    ["/", { "accept-language": "en-US,en;q=0.9" }],
    ["/", { "user-agent": safari }],
  ];
  for (const [path, headers] of cases) {
    const response = await render(path, headers, "https://witnessmac.com");
    assert.equal(response.status, 200, `${path} ${JSON.stringify(headers)}`);
    assert.equal(response.headers.get("location"), null);
  }
  // A client navigation is the reader's own choice. The framework answers a
  // bare RSC request with its own 307 to `/?_rsc`, which is not ours to move.
  const navigation = await render("/", { ...english, rsc: "1" }, "https://witnessmac.com");
  assert.notEqual(navigation.status, 302);
  assert.doesNotMatch(navigation.headers.get("location") ?? "", /^\/(en|ru|uk)\b/);
  // A link from another site is a typed address for this purpose.
  const fromElsewhere = await render("/", { ...english, referer: "https://t.me/" }, "https://witnessmac.com");
  assert.equal(fromElsewhere.status, 302);
});

test("moves only the root, never a page that already has its language", async () => {
  for (const path of ["/vergleich", "/datenschutz", "/en", "/ru", "/danke"]) {
    const response = await render(path, { "user-agent": safari, "accept-language": "uk-UA,uk;q=0.9" }, "https://witnessmac.com");
    assert.notEqual(response.status, 302, path);
  }
});

test("keeps legal metadata route-specific and non-indexable", async () => {
  const expected = new Map([
    ["/impressum", "Anbieterkennzeichnung und rechtliche Hinweise"],
    ["/agb", "Vertrags- und Lizenzbedingungen für den Kauf"],
    ["/datenschutz", "Datenschutzerklärung für die Website"],
    ["/widerruf", "Widerrufsbelehrung und Muster-Widerrufsformular"],
    ["/lizenzen", "Quelloffene Komponenten und Spracherkennungsmodelle"],
    ["/en/legal-notice", "Provider identification and legal information"],
    ["/en/terms", "Terms of sale and licence terms"],
    ["/en/privacy", "Privacy policy for the website"],
    ["/en/cancellation", "Right of withdrawal and model withdrawal form"],
    ["/en/licences", "Open-source components and speech recognition models"],
  ]);
  for (const [route, description] of expected) {
    const response = await render(route);
    const html = await response.text();
    assert.match(html, /<meta name="robots" content="noindex, nofollow"/i, route);
    assert.match(html, new RegExp(description), route);
    assert.doesNotMatch(html, /property="og:/i, route);
  }
});

test("serves host-consistent crawl files containing only indexable landing routes", async () => {
  const [robotsResponse, sitemapResponse] = await Promise.all([
    render("/robots.txt", {}, "https://preview.example"),
    render("/sitemap.xml", {}, "https://preview.example"),
  ]);
  const [robots, sitemap] = await Promise.all([robotsResponse.text(), sitemapResponse.text()]);
  assert.equal(robotsResponse.status, 200);
  assert.match(robots, /Allow: \/\n/);
  assert.doesNotMatch(robots, /Disallow:\s*\/danke/);
  assert.match(robots, /Sitemap: https:\/\/preview\.example\/sitemap\.xml/);
  assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]), [
    "https://preview.example",
    "https://preview.example/en",
    "https://preview.example/ru",
    "https://preview.example/uk",
    ...comparisonPaths.map((path) => `https://preview.example${path}`),
    ...englishComparisonPaths.map((path) => `https://preview.example${path}`),
  ]);
  // Google uses lastmod and ignores changefreq and priority. Without it the
  // sitemap said nothing when seven pages were rewritten on one day.
  const entries = [...sitemap.matchAll(/<url>.*?<\/url>/gs)].map((match) => match[0]);
  for (const entry of entries) {
    assert.match(entry, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/, entry);
  }
  const dated = entries.find((entry) => entry.includes("/en/guides/dictation-missed-words"));
  assert.match(dated, /<lastmod>2026-10-01<\/lastmod>/, "a page's own check date is its lastmod");
  assert.doesNotMatch(sitemap, /danke|impressum|datenschutz|widerruf|agb|lizenzen|download/);
  assert.doesNotMatch(sitemap, /\/en\/(terms|cancellation|privacy|legal-notice|licences)/);
});

test("renders the source-dated comparison hub and every required AEO route", async () => {
  for (const route of comparisonPaths) {
    const response = await render(route, {
      "user-agent": "Twitterbot/1.0",
      "x-forwarded-host": "preview.example",
      "x-forwarded-proto": "https",
    }, "https://preview.example");
    const html = await response.text();
    assert.equal(response.status, 200, route);
    assert.match(html, /<html lang="de">/i, route);
    assert.match(html, new RegExp(`<link rel="canonical" href="https://preview\\.example${route}"`, "i"), route);
    assert.doesNotMatch(html, /<meta name="robots" content="noindex/i, route);
    if (route !== "/vergleich") {
      assert.match(html, /\d{1,2}\. (?:Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember) \d{4}/, route);
      assert.match(html, /Offizielle Quellen/, route);
      assert.doesNotMatch(html, /(?:og:image|twitter:image|\/og\.png)/i, route);
      assert.match(html, /nicht öffentlich dokumentiert/, route);
    }
  }
});

test("VoiceInk compares current models and offers the free Witness download, never paid entry", async () => {
  const path = "/vergleich/voiceink-vs-witness";
  const html = await (await render(path)).text();
  const content = html.replace(/<script[\s\S]*?<\/script>/g, "");
  const free = [...content.matchAll(/<a [^>]*href="\/danke\?download=auto"[^>]*>Witness 13 Tage kostenlos testen/g)];
  assert.equal(free.length, 2, "hero and verdict must offer the same free route");
  assert.doesNotMatch(content, /href="\/(?:start|buy)|Witness plant|Sprachwahl nicht am Modell/);
  for (const phrase of [
    "3 Tage ohne E-Mail", "weitere 10 mit kostenlosem Testschlüssel", "Keine Kreditkarte",
    "€4,99 für die ersten 14 Tage ab Kauf, danach automatisch €49 pro Jahr",
    "Whisper: 100 Sprachen", "Parakeet: 25 europäische Sprachen", "macOS 15", "7 Tage",
    "https://tryvoiceink.com/docs/transcription-history", 'href="/#verifikation"',
  ]) assert.ok(content.includes(phrase), phrase);
  const schema = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].flatMap((match) => JSON.parse(match[1]));
  const article = schema.find((entry) => entry["@type"] === "Article");
  const faq = schema.find((entry) => entry["@type"] === "FAQPage");
  assert.equal(article.dateModified, "2026-12-13");
  assert.ok(faq.mainEntity.every(({ acceptedAnswer }) => content.includes(acceptedAnswer.text)));
  const sitemap = await (await render("/sitemap.xml")).text();
  assert.ok(sitemap.includes(path + "</loc><lastmod>" + article.dateModified + "</lastmod>"));
});

test("sells the Sprecho alternative in the snippet, not only on the page", async () => {
  // Since 14.10 the page ranks 3rd for "sprecho alternative" with no clicks
  // (witness-seo/reports/2026-10-12.md), so title and description carry the
  // reason to leave: the cloud and the monthly plan.
  const html = await (await render("/vergleich/sprecho-alternative")).text();
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? "";
  assert.match(title, /^Sprecho-Alternative: Diktat bleibt auf dem Mac/);
  assert.ok(title.length <= 60, title);
  assert.ok(description.length <= 160, description);
  assert.match(description, /€12,99 im Monat/);
  assert.match(description, /€99 einmal/);
  assert.match(html, /14\. Oktober 2026/);
  assert.match(html, /Sprecho-Alternative ohne Monatsabo\?/);
  const ownText = html.replace(/<script[\s\S]*?<\/script>/g, "");
  assert.doesNotMatch(ownText, /\u2014/);
});

test("points the roundup and the links to it at \"best dictation app for Mac\"", async () => {
  // Monitor 02.11: the roundup takes 69 of 97 weekly impressions for six forms
  // of "best dictation app for mac", at position ~66. Title, H1 and the anchor
  // text of in-text links from four English pages now carry that phrase.
  const path = "/en/compare/best-dictation-apps-mac";
  const html = await (await render(path)).text();
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? "";
  assert.match(title, /^Best Dictation App for Mac \(2026\)/);
  assert.ok(title.length <= 60, title);
  assert.ok(description.length <= 160, description);
  assert.match(html, /<h1[^>]*>The best dictation app for Mac: nine options, and how to choose<\/h1>/);
  assert.match(html, /What is the best dictation app for Mac\?/);
  for (const from of ["/en/guides/mac-dictation", "/en/compare/wispr-flow-alternatives", "/en/guides/dictation-missed-words", "/en/compare/wispr-flow-pricing"]) {
    const page = await (await render(from)).text();
    assert.match(page, new RegExp(`<p>[^<]*<a href="${path}">best dictation app for Mac</a>`), from);
    assert.doesNotMatch(page.replace(/<script[\s\S]*?<\/script>/g, ""), /\u2014/, from);
  }
  const en = await (await render("/en")).text();
  const firstEnglish = en.match(/hrefLang="en">([^<]+)<\/a>/i)?.[1] ?? en.match(/hreflang="en">([^<]+)<\/a>/)?.[1];
  assert.equal(firstEnglish, "Best dictation app for Mac");
});

test("gives the pages already on page one a snippet that says why to click", async () => {
  // Search Console, 7 days to 22.10: these pages sit between positions 5 and 10
  // with few clicks, while the Sprecho page took its first clicks after the same
  // change in #22. Each snippet now names the reason to switch, and none of them
  // describes a check before insertion: Witness inserts at once and marks after.
  const pages = [
    ["/vergleich/wispr-flow-alternative", /^Wispr-Flow-Alternative ohne Cloud und Konto/, [/\$144 im Jahr/, /€99 einmal/]],
    ["/en/compare/wispr-flow-alternatives", /^Wispr Flow Alternatives That Run on Your Mac/, [/\$144 a year/, /second look/]],
    ["/vergleich/diktiersoftware-mac-dsgvo", /^Diktiersoftware Mac DSGVO: Diktate bleiben lokal/, [/keinen Server/, /§ 203 StGB/]],
    ["/en/guides/dictation-missed-words", /^Why Dictation Drops Words, and How to Catch It/, [/three habits/]],
    ["/vergleich", /^Diktier-Apps für den Mac 2026 im Vergleich/, [/€99 einmal/]],
  ];
  for (const [path, titlePattern, descriptionPatterns] of pages) {
    const html = await (await render(path)).text();
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? "";
    assert.match(title, titlePattern, path);
    assert.ok(title.length <= 60, title);
    assert.ok(description.length <= 160, description);
    for (const pattern of descriptionPatterns) assert.match(description, pattern, path);
    const ownText = html.replace(/<script[\s\S]*?<\/script>/g, "");
    assert.doesNotMatch(ownText, /\u2014/, path);
    assert.doesNotMatch(ownText, /before they reach a document|vor dem Einfügen|verlorenen Verneinung/, path);
  }
  const wispr = await (await render("/vergleich/wispr-flow-alternative")).text();
  assert.match(wispr, /Wispr-Flow-Alternative ohne Konto\?/);
});

test("describes the landing image as marked after insertion in every language", async () => {
  for (const path of ["/", "/en", "/ru", "/uk"]) {
    const html = await (await render(path)).text();
    assert.doesNotMatch(html, /до вставки|до вставлення|unsichere Stellen prüfen, Text|review uncertain passages, and insert/, path);
  }
});

test("answers the roundup search on the hub with one dated, sourced table", async () => {
  // Since 27.09 /vergleich is the page for "Diktier-App Mac" (docs/seo/BACKLOG.md,
  // item 5), so it carries the same promises as a single comparison.
  const html = await (await render("/vergleich")).text();
  const table = html.match(/<table>([\s\S]*?)<\/table>/)?.[1] ?? "";
  const apps = [...table.matchAll(/<th scope="row"><a href="([^"]+)">([^<]+)<\/a>/g)].map((match) => [match[2], match[1]]);
  assert.deepEqual(apps.map(([app]) => app), ["macOS-Diktierfunktion", "MacWhisper", "Sprecho", "Superwhisper", "VoiceInk", "Wispr Flow", "Witness"]);
  for (const [app, href] of apps) {
    if (app !== "Witness") assert.ok(comparisonPaths.includes(href), `${app} -> ${href}`);
  }
  assert.match(html, /<title>[^<]{1,60}<\/title>/);
  assert.match(html, /30\. September 2026/);
  assert.match(html, /Offizielle Quellen/);
  assert.match(html, /nicht öffentlich dokumentiert/);
  assert.match(html, /Witness ist unser eigenes Produkt/);
  // Since 30.09 the hub argues for Witness: the marker for uncertain passages is a
  // column, the sections ask for the trial, and the verdict recommends Witness.
  assert.match(table, /Markierung unsicherer Stellen/);
  assert.ok([...html.matchAll(/href="\/danke\?download=auto"/g)].length >= 3);
  assert.match(html, /ist Witness unsere Empfehlung/);
  // The cards quote the older comparisons' descriptions, which are theirs to fix.
  const ownText = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/aria-labelledby="einzelvergleiche"[\s\S]*?<\/section>/, "");
  assert.doesNotMatch(ownText, /\u2014/);
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].flatMap((match) => JSON.parse(match[1]));
  const faq = scripts.find((entry) => entry["@type"] === "FAQPage");
  assert.equal(faq.mainEntity.length, [...html.matchAll(/<h3>[^<]+\?<\/h3>/g)].length);
  assert.ok(scripts.some((entry) => entry["@type"] === "CollectionPage"));
});

test("renders English comparisons and guides in English, with no German chrome", async () => {
  // Both dictionaries must name the same things, or an English page renders an
  // empty label where the German one has text.
  const { comparisonChrome } = await import("../app/_data/comparisonChrome.ts");
  assert.deepEqual(Object.keys(comparisonChrome.en).sort(), Object.keys(comparisonChrome.de).sort());
  assert.doesNotMatch(JSON.stringify(comparisonChrome.en), /\u2014/, "no long dashes in the English chrome");

  // hreflang only counts when both pages name each other.
  const { comparisonsIn } = await import("../app/_data/comparisons.ts");
  const everyPage = [...comparisonsIn("de"), ...comparisonsIn("en")];
  for (const page of everyPage.filter((entry) => entry.translation)) {
    const other = everyPage.find((entry) => entry.path === page.translation);
    assert.equal(other?.translation, page.path, `${page.path} <-> ${page.translation}`);
  }

  // A slug with no page is a 404, not an empty template.
  for (const route of ["/en/compare/does-not-exist", "/en/guides/does-not-exist"]) {
    assert.equal((await render(route)).status, 404, route);
  }

  const englishHome = await (await render("/en")).text();
  for (const route of englishComparisonPaths) {
    const response = await render(route, {
      "x-forwarded-host": "preview.example",
      "x-forwarded-proto": "https",
    }, "https://preview.example");
    const html = await response.text();
    assert.equal(response.status, 200, route);
    assert.match(html, /<html lang="en">/i, route);
    assert.match(html, new RegExp(`<link rel="canonical" href="https://preview\\.example${route}"`, "i"), route);
    assert.match(html, /<meta property="og:locale" content="en_GB"/i, route);
    assert.match(html, /"inLanguage":"en"/, route);
    assert.match(html, /Official sources/, route);
    assert.match(html, /href="\/danke\?lang=en&amp;download=auto"/, route);
    // A comparison says so where a rival's feature is undocumented; a guide may compare nothing.
    if (route.startsWith("/en/compare/")) assert.match(html, /not publicly documented/, route);
    assert.doesNotMatch(html, /Startseite|Offizielle Quellen|Für Mac laden|Fakten geprüft|Rechtliche Links|href="\/agb"/, route);
    assert.doesNotMatch(html, /\u2014/, `${route}: no long dashes`);
    // The German pages went unlinked for weeks; an English one may not.
    assert.match(englishHome, new RegExp(`<a href="${route}"`), `/en -> ${route}`);
  }
});

test("puts the title, description and canonical in <head> for every visitor", async () => {
  // Until 27.09 only bots on the framework's short list (Bingbot, Twitterbot)
  // got them there; everyone else, Googlebot and the AI crawlers included, got
  // them streamed into a hidden <div> in <body>.
  const agents = [
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36",
    "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.1; +https://openai.com/gptbot)",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)",
  ];
  for (const route of ["/", "/en", "/vergleich", "/vergleich/mac-diktierfunktion"]) {
    for (const agent of agents) {
      const html = await (await render(route, { "user-agent": agent })).text();
      const head = html.slice(0, html.indexOf("</head>"));
      const label = `${route} as ${agent.match(/(Chrome|Googlebot|GPTBot|ClaudeBot|PerplexityBot)/)[1]}`;
      assert.match(head, /<title>[^<]+<\/title>/, label);
      assert.match(head, /<meta name="description" content="[^"]+"/, label);
      assert.match(head, /<link rel="canonical" href="[^"]+"/, label);
      assert.doesNotMatch(html, /<div hidden id="S:\d+">/, label);
    }
  }
});

test("links every landing page to the hub and each comparison", async () => {
  // Until 27.09 no page linked here, so Google knew the comparisons only from
  // the sitemap and had indexed none of them.
  for (const route of ["/", "/en", "/ru", "/uk"]) {
    const html = await (await render(route)).text();
    for (const path of comparisonPaths) {
      assert.match(html, new RegExp(`<a href="${path}" hreflang="de">`, "i"), `${route} -> ${path}`);
    }
  }
});

test("keeps visible FAQ, offer data, and structured data in parity", async () => {
  for (const route of ["/", "/en"]) {
    const response = await render(route);
    const html = await response.text();
    const scripts = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map((match) => JSON.parse(match[1]));
    assert.equal(scripts.length, 2, route);
    const software = scripts.find((entry) => entry["@type"] === "SoftwareApplication");
    const faq = scripts.find((entry) => entry["@type"] === "FAQPage");
    assert.deepEqual(software.offers.map((offer) => offer.price), ["99", "49"]);
    assert.match(software.operatingSystem, /macOS 14\.4/);
    assert.equal(faq.mainEntity.length, 11);
    for (const item of faq.mainEntity) {
      assert.ok(html.includes(item.name), `${route}: missing visible FAQ question`);
      assert.ok(html.includes(item.acceptedAnswer.text), `${route}: missing visible FAQ answer`);
    }
  }
});

test("keeps download routing index-safe and fails to an honest localized page", async () => {
  const response = await render("/download?lang=en");
  assert.equal(response.status, 307);
  assert.equal(response.headers.get("location"), "http://localhost/danke?lang=en&download=unavailable");
  assert.equal(response.headers.get("cache-control"), "private, no-store");
  assert.equal(response.headers.get("referrer-policy"), "no-referrer");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow, noarchive");

  const original = process.env.DOWNLOAD_URL;
  process.env.DOWNLOAD_URL = "https://downloads.example/Witness.dmg";
  try {
    const startedPageHtml = await (await render("/danke?download=auto")).text();
    assert.match(startedPageHtml, /<iframe[^>]+aria-hidden="true"[^>]+tabindex="-1"/i);

    // The button click already fetched the file, so this one must not fetch it
    // a second time, and the link to start it again stays.
    const clickedPageHtml = await (await render("/danke?download=started")).text();
    assert.doesNotMatch(clickedPageHtml, /<iframe/i);
    assert.match(clickedPageHtml, /<a class="inline-download" href="\/download"/);
    const startedState = startedPageHtml.match(/<div class="download-confirmation">[\s\S]*?<\/div>/)?.[0];
    assert.ok(startedState);
    assert.ok(clickedPageHtml.includes(startedState));
  } finally {
    if (original === undefined) delete process.env.DOWNLOAD_URL;
    else process.env.DOWNLOAD_URL = original;
  }
});

test("redirects to a validated HTTPS download when the runtime target is configured", async () => {
  const original = process.env.DOWNLOAD_URL;
  process.env.DOWNLOAD_URL = "https://downloads.example/Witness.dmg?channel=stable";
  try {
    const response = await render("/download");
    assert.equal(response.status, 307);
    assert.equal(response.headers.get("location"), "https://downloads.example/Witness.dmg?channel=stable");
    assert.equal(response.headers.get("cache-control"), "private, no-store");
    assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow, noarchive");
  } finally {
    if (original === undefined) delete process.env.DOWNLOAD_URL;
    else process.env.DOWNLOAD_URL = original;
  }
});

test("keeps the two rules that decide whether the tag sends anything at all", async () => {
  // Both of these shipped broken, both were invisible from the outside, and
  // both produce the same symptom: gtag.js loads, `gtm.load` fires, the page
  // looks instrumented, and the property receives nothing. They are asserted
  // from the source because the browser half cannot be run here -- what makes
  // them true is one word and one line order, and both are easy to tidy away.
  const gtag = await readFile(new URL("app/_lib/gtag.ts", projectRoot), "utf8");
  const shim = gtag.slice(gtag.indexOf("function ensureGtag"), gtag.indexOf("let loading"));

  // gtag.js replays an `Arguments` object as a command and ignores an `Array`.
  // `function gtag(...args) { push(args) }` reads like Google's snippet and is
  // an off switch: every consent, config and event is dropped in silence.
  assert.match(shim, /push\(arguments\)/, "the dataLayer shim must push the arguments object, never an array");
  assert.doesNotMatch(shim, /push\(args\)/, "a rest parameter here disables the whole tag");

  const measure = await readFile(new URL("app/_lib/measure.ts", projectRoot), "utf8");
  const report = measure.slice(measure.indexOf("export function reportDownload"));

  // Effects run child-first: the download reports itself before the consent
  // banner at the bottom of the tree loads the tag. An `event` replayed ahead
  // of the `config` for its own measurement id is dropped, so the page sends a
  // page_view and no conversion -- which looks exactly like a working tag.
  const loaded = report.indexOf("startMeasurement(");
  const reported = report.indexOf("reportDownloadToGoogle(");
  assert.ok(loaded !== -1, "reportDownload must load the tag itself");
  assert.ok(loaded < reported, "the tag must be configured before the event is queued, or the event is dropped");
});

test("removes all disposable starter-preview code", async () => {
  const packageJson = await readFile(new URL("package.json", projectRoot), "utf8");
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("app/_sites-preview/SkeletonPreview.tsx", projectRoot)));
  await assert.rejects(access(new URL("app/_sites-preview/preview.css", projectRoot)));
});

test("forwards the analytics prefix to PostHog's EU region, without the cookie jar", async () => {
  // The proxy is the one piece no rendered page can show. It is also the piece
  // whose failure is invisible: a broken prefix means every event 404s and the
  // dashboard is simply empty, which looks exactly like having no visitors.
  //
  // The upstream is not called here. What is asserted is what the request is
  // turned into, because that is what section 8 of both policies describes.
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `proxy-${process.pid}-${Math.random()}`);
  const { default: worker } = await import(workerUrl.href);

  const seen = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (request) => {
    seen.push(request);
    return new Response("{}", { status: 200, headers: { "content-type": "application/json" } });
  };
  try {
    const env = { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } };
    const ctx = { waitUntil() {}, passThroughOnException() {} };

    const captured = await worker.fetch(
      new Request("http://localhost/ingest/e/?ip=1", {
        method: "POST",
        body: "{}",
        headers: { cookie: "witness.consent=granted", "cf-connecting-ip": "203.0.113.7", "content-type": "application/json" },
      }),
      env,
      ctx,
    );
    assert.equal(captured.status, 200);
    assert.equal(seen.length, 1);
    assert.equal(seen[0].url, "https://eu.i.posthog.com/e/?ip=1");
    // The reader's own cookies are not a processor's business -- least of all
    // the answer they gave this site's consent banner.
    assert.equal(seen[0].headers.get("cookie"), null);
    // Without this every reader resolves to one Cloudflare address, and the
    // country column becomes a single row. The policies say it is passed on.
    assert.equal(seen[0].headers.get("x-forwarded-for"), "203.0.113.7");

    // PostHog serves its own bundles from a second host; routing those at the
    // ingest host returns 404 for each one.
    await worker.fetch(new Request("http://localhost/ingest/static/array.js"), env, ctx);
    assert.equal(seen[1].url, "https://eu-assets.i.posthog.com/static/array.js");

    // A path that merely starts with the same letters is the app's, not the proxy's.
    await worker.fetch(new Request("http://localhost/ingested"), env, ctx);
    assert.equal(seen.length, 2, "/ingested is a page, not the analytics prefix");
  } finally {
    globalThis.fetch = realFetch;
  }
});

test("no page calls Stripe the merchant of record or promises VAT in the price", async () => {
  // The links the app opens since October have Managed Payments off: the
  // provider sells, invoices, and is not a VAT payer. A page that still says
  // otherwise tells a buyer who the seller is wrongly.
  const routes = [...legalRoutes, ...legalRoutesEn, "/", "/en", "/ru", "/uk"];
  for (const route of routes) {
    const html = await (await render(route)).text();
    assert.doesNotMatch(html, /merchant of record/i, route);
    assert.doesNotMatch(html, /inkl\. MwSt|einschließlich der gesetzlichen Umsatzsteuer|incl\. VAT|including statutory VAT|включая НДС|включно з ПДВ/i, route);
  }
});

// MARK: - The paid-entry pages

test("the paid-entry page leads with the payment, says what follows it, and never offers the free download", async () => {
  for (const [path, lang, line, cta] of [
    ["/start", "de", "€4,99 für die ersten 14 Tage ab Kauf. Danach €49 pro Jahr, automatisch, wenn du nicht bis zum 14. Tag kündigst. Dann zahlst du nichts weiter.", "Für €4,99 starten"],
    ["/en/start", "en", "€4.99 for the first 14 days from purchase. Then €49 a year, automatically, unless you cancel by day 14. Then you pay nothing more.", "Start for €4.99"],
    ["/es/start", "es", "4,99 € por los primeros 14 días desde la compra. Después, 49 € al año de forma automática, salvo que canceles antes de que termine el día 14. Si cancelas, no se te cobrará nada más.", "Empezar por 4,99 €"],
    ["/it/start", "it", "4,99 € per i primi 14 giorni dall’acquisto. Poi 49 € all’anno in automatico, a meno che tu non disdica entro il 14° giorno. Se disdici, non paghi altro.", "Inizia con 4,99 €"],
    ["/fr/start", "fr", "4,99 € pour les 14 premiers jours à compter de l’achat. Puis 49 € par an automatiquement, sauf résiliation avant la fin du 14e jour. Dans ce cas, aucun autre montant n’est prélevé.", "Commencer à 4,99 €"],
  ]) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();

    assert.match(html, /<meta name="robots" content="noindex, nofollow"/, `${path} stays out of the index`);
    assert.doesNotMatch(html, /<link rel="canonical"/, `${path} is not a second copy of the landing page`);
    // The sentence that matters legally: what is charged today, what on day 15,
    // and how to stop it. It sits under the hero button and again in the price section.
    assert.ok((html.split(line).length - 1) >= 2, `${path} must state the price line next to the button and in the price section`);
    assert.ok(html.includes(cta), path);
    assert.match(html, new RegExp(`<html[^>]*lang="${lang}"|lang="${lang}"`), path);

    // It does not lead with, link to, or advertise the free download.
    assert.doesNotMatch(html, /href="\/danke/, `${path} must not link to the free download`);
    assert.doesNotMatch(html, /href="\/download/, `${path} must not link to the file`);
    assert.doesNotMatch(html, /13 Tage|13 days|kostenlos testen|try free|Try free/i, `${path} must not mention the free trial`);
    assert.doesNotMatch(html, /href="\/(?:en|ru|uk)?"|href="\/vergleich/, `${path} must not lead anywhere that sells the free trial`);

    // The §312k button is on the page, and the buy button needs the declaration.
    const cancelHref = { de: "/kuendigen", en: "/en/cancel-subscription", es: "/es/cancelar-suscripcion", it: "/it/annulla-abbonamento", fr: "/fr/resilier-abonnement" }[lang];
    assert.match(html, new RegExp(`href="${cancelHref}"`), `${path} must carry the cancellation button`);
  }
});

test("the new-market paid pages localize every visible sales block and expose every language switch", async () => {
  for (const [path, checks] of [
    ["/es/start", [/Dicta en lugar de escribir/, /Te avisa cuando algo merece una segunda mirada/, /reglas calibradas para el español/]],
    ["/it/start", [/Detta invece di digitare/, /Ti avvisa quando qualcosa merita un controllo/, /regole calibrate per l’italiano/]],
    ["/fr/start", [/Dictez au lieu de taper/, /Une dictée qui vous montre ce qu’il faut vérifier/, /règles calibrées pour le français/]],
  ]) {
    const html = await (await render(path)).text();
    for (const check of checks) assert.match(html, check, path);
    assert.doesNotMatch(html, /Dictate instead of typing|What you get|Straight answers before you buy/, path);
    assert.doesNotMatch(html, /accettare alla cieca|parole chiaramente danneggiate|règles mesurées|signal là où|señal donde conviene/, path);
    // What Witness marks stays internal (Igor, 13.10 and 28.10): no list of categories on the page.
    assert.doesNotMatch(html, /importes, fechas|importi, date|montants, les dates|mal reconocidas|riconosciute male|mal reconnus/, path);
    for (const locale of ["de", "en", "es", "it", "fr"]) {
      if (!path.startsWith(`/${locale}/`)) assert.match(html, new RegExp(`hreflang="${locale}"`, "i"), `${path} → ${locale}`);
    }
  }
});

test("the buy button sends the reader through /buy, which hands over the intro link and no promotion code", async () => {
  const html = await (await render("/start")).text();
  assert.match(html, /<a[^>]+href="\/buy\?plan=intro"[^>]*data-cta="start-buy"|<a[^>]+data-cta="start-buy"[^>]+href="\/buy\?plan=intro"/);
  // No declaration box: the statutory fourteen days of withdrawal apply, and the
  // page must not claim a waiver nobody made.
  assert.equal((html.match(/<input[^>]+type="checkbox"/g) ?? []).length, 1, "the theme switch is the only checkbox on the page");
  assert.doesNotMatch(html, /aria-disabled="true"/);
  assert.doesNotMatch(html, /Widerrufsrecht verliere|give up my right of withdrawal/);
  assert.match(html, /href="\/widerruf"/);
  // (the sentence is still in the serialized props of the client component, so look for the element)
  assert.doesNotMatch(html, /<p class="start-noscript">Der Kauf ist in Kürze möglich/);

  const redirect = await render("/buy?plan=intro", { cookie: "witness_offer=tamara" });
  assert.equal(redirect.status, 307);
  const location = redirect.headers.get("location") ?? "";
  assert.match(location, /^https:\/\/buy\.stripe\.com\/5kQaEXeMY7NIdEMbAmds405$/);
  assert.ok(!location.includes("prefilled_promo_code"), "the partner code must not ride along");
  assert.equal(redirect.headers.get("x-robots-tag"), "noindex, nofollow, noarchive");
});

test("the page after the payment tells a buyer which address to enter, and never mentions a trial", async () => {
  for (const [path, must, mustNot] of [
    ["/start/danke", [/Gib dort die Adresse ein, mit der du gerade bezahlt hast/, /href="\/manage"/, /href="\/kuendigen"/], /13 Tage|kostenlos|zehn weitere/i],
    ["/en/start/danke", [/Enter the one you just paid with/, /href="\/manage"/, /href="\/en\/cancel-subscription"/], /13 days|free trial|ten more/i],
    ["/es/start/gracias", [/dirección con la que acabas de pagar/, /href="\/manage"/, /href="\/es\/cancelar-suscripcion"/], /prueba gratis|free trial/i],
    ["/it/start/grazie", [/indirizzo usato per il pagamento/, /href="\/manage"/, /href="\/it\/annulla-abbonamento"/], /prova gratuita|free trial/i],
    ["/fr/start/merci", [/adresse e-mail utilisée pour le paiement/, /href="\/manage"/, /href="\/fr\/resilier-abonnement"/], /essai gratuit|free trial/i],
  ]) {
    const html = await (await render(path)).text();
    for (const pattern of must) assert.match(html, pattern, path);
    assert.doesNotMatch(html, mustNot, path);
    assert.match(html, /<meta name="robots" content="noindex, nofollow"/, path);
    // One return address for the Payment Link, so every page offers every language.
    for (const destination of ["/start/danke", "/en/start/danke", "/es/start/gracias", "/it/start/grazie", "/fr/start/merci"]) {
      if (destination !== path) assert.match(html, new RegExp(`href="${destination}"`), `${path} → ${destination}`);
    }
  }
});

test("the cancellation form works without JavaScript and answers in the same words the mail carries", async () => {
  const de = await (await render("/kuendigen")).text();
  const deForm = de.match(/<form[^>]*>/)?.[0] ?? "";
  assert.match(deForm, /method="post"/);
  assert.match(deForm, /action="\/kuendigen\/senden"/);
  assert.match(de, /<input[^>]+name="email"[^>]+type="email"|<input[^>]+type="email"[^>]+name="email"/);
  assert.match(de, /Jetzt kündigen/);

  const done = await (await render("/kuendigen?status=done")).text();
  assert.match(done, /Deine Kündigung ist eingegangen/);
  assert.doesNotMatch(done, /<form/, "a received cancellation is not offered again");

  const failed = await (await render("/kuendigen?status=failed")).text();
  assert.match(failed, /Das hat nicht geklappt/);
  assert.match(failed, /<form/);

  const en = await (await render("/en/cancel-subscription")).text();
  assert.match(en.match(/<form[^>]*>/)?.[0] ?? "", /action="\/en\/cancel-subscription\/submit"/);
  assert.match(en, /Cancel now/);

  for (const [path, action, label] of [
    ["/es/cancelar-suscripcion", "/es/cancelar-suscripcion/enviar", /Cancelar ahora/],
    ["/it/annulla-abbonamento", "/it/annulla-abbonamento/invia", /Disdici ora/],
    ["/fr/resilier-abonnement", "/fr/resilier-abonnement/envoyer", /Résilier maintenant/],
  ]) {
    const html = await (await render(path)).text();
    assert.match(html.match(/<form[^>]*>/)?.[0] ?? "", new RegExp(`action="${action}"`), path);
    assert.match(html, label, path);
  }
});

test("a cancellation with no usable address never reaches the service", async () => {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${Math.random()}`);
  const { default: worker } = await import(workerUrl.href);
  const form = new FormData();
  form.set("email", "not an address");
  const response = await worker.fetch(
    new Request("http://localhost/kuendigen/senden", { method: "POST", body: form }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(response.status, 303);
  assert.equal(response.headers.get("location"), "http://localhost/kuendigen?status=failed");
});

test("manage subscription sends the reader to Stripe's customer portal login", async () => {
  const response = await render("/manage");
  assert.equal(response.status, 307);
  assert.match(response.headers.get("location") ?? "", /^https:\/\/billing\.stripe\.com\/p\/login\//);
  assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow, noarchive");
});

test("every page of the shop carries the cancellation button, and the sitemap leaves the paid-entry pages out", async () => {
  const expected = { "/": "/kuendigen", "/en": "/en/cancel-subscription", "/ru": "/en/cancel-subscription", "/uk": "/en/cancel-subscription" };
  for (const [route, href] of Object.entries(expected)) {
    const html = await (await render(route)).text();
    assert.match(html, new RegExp(`href="${href}"`), `${route} must carry the cancellation button`);
  }
  for (const route of ["/agb", "/datenschutz", "/en/terms", "/vergleich"]) {
    const html = await (await render(route)).text();
    assert.match(html, /href="\/kuendigen"|href="\/en\/cancel-subscription"/, `${route} must carry the cancellation button`);
  }

  const sitemap = await (await render("/sitemap.xml")).text();
  for (const path of ["/start", "/kuendigen", "/manage", "/cancel-subscription"]) {
    assert.ok(!sitemap.includes(path), `${path} must stay out of the sitemap`);
  }
});

test("the terms describe the introductory offer, the thirty-day key and the daily update check", async () => {
  const de = await (await render("/agb")).text();
  for (const claim of ["Einführungsangebot von €4,99 für die ersten 14 Tage", "am 15. Tag automatisch €49", "Verträge hier kündigen", "etwa 30 Tage", "einmal am Tag bei GitHub"]) {
    assert.ok(de.includes(claim), `the German terms must state ${claim}`);
  }
  const en = await (await render("/en/terms")).text();
  for (const claim of ["introductory offer of €4.99 for the first 14 days", "charges €49 on day 15", "Cancel contracts here", "about 30 days", "asks GitHub once a day"]) {
    assert.ok(en.includes(claim), `the English terms must state ${claim}`);
  }

  const datenschutz = await (await render("/datenschutz")).text();
  assert.match(datenschutz, /etwa einmal im Monat/);
  assert.match(datenschutz, /Einmal am Tag, solange „Automatisch nach Updates suchen“/);
  const privacy = await (await render("/en/privacy")).text();
  assert.match(privacy, /about once a month/);
  assert.match(privacy, /Once a day while “Check for updates automatically”/);
});

test("all landing locales disclose model limits, restart flow and the Notetaker demo", async () => {
  const { releaseCopy, speechModels } = await import("../app/_data/releaseCopy.ts");
  for (const [locale, route] of [["de", "/"], ["en", "/en"], ["ru", "/ru"], ["uk", "/uk"]]) {
    const html = await (await render(route)).text();
    const section = html.match(/<div class="release-features"[\s\S]*?(?=<div class="features-grid">)/)?.[0] ?? "";
    assert.match(html, /href="#neu"/);
    assert.match(section, /0\.6\.27/);
    for (const model of speechModels) assert.ok(section.includes(model.name), `${route}: missing model`);
    assert.ok(section.includes(releaseCopy[locale].demoNote), `${route}: demo limitation must be beside the feature`);
    assert.ok(section.includes(releaseCopy[locale].modelsNote), `${route}: additional disk space must be disclosed`);
    const scripts = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map((match) => JSON.parse(match[1]));
    const faq = scripts.find((entry) => entry["@type"] === "FAQPage");
    for (const question of releaseCopy[locale].faq) {
      assert.ok(faq.mainEntity.some((item) => item.name === question.q && item.acceptedAnswer.text === question.a), `${route}: FAQ metadata must match visible release answers`);
    }
  }
});

test("links comparison topics in the article and keeps edit dates separate from fact checks", async () => {
  const privacy = await (await render("/vergleich/diktiersoftware-mac-dsgvo")).text();
  assert.ok(privacy.includes('<a href="/vergleich/sprecho-alternative">Sprecho</a>'));
  assert.ok(privacy.includes('<a href="/vergleich/macwhisper-alternative">Vergleich mit MacWhisper</a>'));
  const roundup = await (await render("/en/compare/best-dictation-apps-mac")).text();
  assert.ok(roundup.includes('<a href="/en/compare/wispr-flow-alternatives">Wispr Flow alternatives</a>'));
  assert.match(roundup, /20 October 2026/);
  assert.match(roundup, /"dateModified":"2026-12-23"/);
  assert.match(roundup, /If other people act on what you dictate, choose Witness\./);
  const sitemap = await (await render("/sitemap.xml")).text();
  for (const [slug, edited] of [
    ["sprecho-alternative", "2026-12-20"],
    ["diktiersoftware-mac-dsgvo", "2026-12-20"],
    ["best-dictation-apps-mac", "2026-12-23"],
    ["mac-dictation", "2026-12-20"],
  ]) {
    assert.ok(sitemap.includes("/" + slug + "</loc><lastmod>" + edited + "</lastmod>"), slug);
  }
});
