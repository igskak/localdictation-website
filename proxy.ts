import { NextRequest, NextResponse } from "next/server";
import { isAutomatedClient, preferredHomeLocale } from "./app/_lib/browserLocale";
import { localeHome, locales, pageLocales, parseLocale } from "./app/_lib/locale";

/**
 * The host this request arrived on with its `www.` prefix removed, or null when
 * it did not carry one.
 *
 * Reads the request URL and the Host header only, never `x-forwarded-host`.
 * `requestOrigin` may trust that header, because a wrong canonical on a preview
 * host costs nothing; a redirect built from a header the caller writes is an
 * open redirect, and this is a redirect.
 */
function arrivalHost(request: NextRequest) {
  return (request.nextUrl.host || request.headers.get("host")?.split(",", 1)[0]?.trim() || "").toLowerCase();
}

function apexHost(request: NextRequest) {
  const host = arrivalHost(request);
  const apex = host.startsWith("www.") ? host.slice(4) : "";
  return apex.includes(".") ? apex : null;
}

/** The production domain, the only host that is ever moved from http to https. */
const PRODUCTION_APEX = "witnessmac.com";

/**
 * True when a reader reached the production site over plain http.
 *
 * Found 12.12.2026: http://witnessmac.com answered 200 and, since the canonical
 * follows the protocol that asked, declared itself canonical: Search Console
 * listed `/`, `/en` and `/vergleich/sprecho-alternative` under "Google chose a
 * different canonical". Only the production hosts are moved, so localhost,
 * tests and preview hosts keep plain http, and the target host is fixed here
 * rather than taken from the request, so no header can point it elsewhere.
 */
function insecureProductionRequest(request: NextRequest) {
  const host = arrivalHost(request);
  if (host !== PRODUCTION_APEX && host !== `www.${PRODUCTION_APEX}`) return false;
  // The scheme of the URL itself, which on Cloudflare is the one the reader
  // used. Never `x-forwarded-proto`: on an https request that header saying
  // http would make this redirect to the very URL it was asked for, a loop.
  return request.nextUrl.protocol === "http:";
}

/**
 * The home page to send a reader of the bare root to, or null to serve German.
 *
 * Only a person typing the address or following a plain link is moved. A query
 * string means a campaign chose this page (`gclid`, `gad_campaignid`, `utm_*`,
 * `ref=producthunt`): German ads land German, and the entry URL keeps the tag
 * the dashboards count by. A referrer from this site means the reader got here
 * on purpose, most often by picking DE in the language switcher, which would
 * otherwise bounce them straight back. RSC requests are client navigations.
 */
function browserHome(request: NextRequest) {
  const { pathname, search, host } = request.nextUrl;
  if (pathname !== "/" || search || (request.method !== "GET" && request.method !== "HEAD")) return null;
  if (request.headers.has("rsc") || isAutomatedClient(request.headers.get("user-agent"))) return null;
  const referrer = request.headers.get("referer");
  if (referrer && URL.canParse(referrer) && new URL(referrer).host === host) return null;
  const locale = preferredHomeLocale(request.headers.get("accept-language"), locales, "en");
  return locale && locale !== "de" ? localeHome(locale) : null;
}

export function proxy(request: NextRequest) {
  // Both witnessmac.com and www.witnessmac.com are bound to this worker
  // (tools/deploy-config.mjs), and every absolute URL the site emits -- the
  // canonical, the hreflang set, og:url, sitemap.xml, robots.txt -- is built
  // from the host that asked. Two hosts answering with content therefore
  // published two self-canonicalising copies of the site, each pointing its
  // hreflang at itself: on 23.09.2026 Google had the German home and /en
  // indexed under www and /uk under the apex, which splits the signals of a
  // domain two weeks old. www keeps its route here, because a host that stops
  // resolving cannot redirect anyone, and answers with this instead.
  // Plain http on the production hosts goes the same way, in one hop to
  // https on the apex, whether or not it also carried `www.`.
  const apex = apexHost(request);
  const insecure = insecureProductionRequest(request);
  if (apex || insecure) {
    const target = new URL(request.nextUrl);
    if (insecure) {
      target.protocol = "https:";
      target.host = PRODUCTION_APEX;
      target.port = "";
    } else if (apex) {
      target.host = apex;
    }
    const redirect = NextResponse.redirect(target, 301);
    redirect.headers.set("strict-transport-security", "max-age=31536000");
    return redirect;
  }

  // Temporary and uncached: the same URL answers differently per reader.
  const home = browserHome(request);
  if (home) {
    const redirect = NextResponse.redirect(new URL(home, request.nextUrl), 302);
    redirect.headers.set("cache-control", "private, no-store");
    redirect.headers.set("vary", "Accept-Language");
    redirect.headers.set("strict-transport-security", "max-age=31536000");
    return redirect;
  }

  const requestHeaders = new Headers(request.headers);
  const { pathname, searchParams } = request.nextUrl;
  // German lives at the root, every other locale under its own prefix; /danke and /download carry ?lang=.
  const prefixed = pageLocales.find((locale) => locale !== "de" && (pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)));
  const queried = pathname === "/danke" || pathname === "/download" ? parseLocale(searchParams.get("lang")) : "de";
  const isDownload = pathname === "/download";
  requestHeaders.set("x-page-locale", prefixed ?? queried);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  if (!isDownload) response.headers.set("referrer-policy", "strict-origin-when-cross-origin");
  response.headers.set("x-content-type-options", "nosniff");
  if (!isDownload) {
    response.headers.set("x-frame-options", "DENY");
    response.headers.set("content-security-policy", "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'");
  }
  response.headers.set("strict-transport-security", "max-age=31536000");
  response.headers.set("permissions-policy", "camera=(), geolocation=(), microphone=()");
  // Google's signal for a URL that adapts to the reader's language.
  if (pathname === "/") response.headers.append("vary", "Accept-Language");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|og.png).*)"],
};
