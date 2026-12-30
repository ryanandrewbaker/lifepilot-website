import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");
const config = JSON.parse(read("site.config.json"));
const html = read("public/index.html");
const headers = read("public/_headers");
const wrangler = read("wrangler.jsonc");
const css = read("public/styles.css");
const failures = [];

function assert(condition, message) {
  if (!condition) failures.push(message);
}

const appLinks = [...html.matchAll(/href="(https:\/\/lifepilot\.mrbakes\.au[^"]*)"/g)].map((match) => match[1]);

assert(config.appUrl.startsWith("https://"), "appUrl must be an https URL");
assert(!config.appUrl.includes("app.masis.au"), "do not point appUrl at app.masis.au yet");
assert(appLinks.length === 1, `expected 1 application link, found ${appLinks.length}`);
assert(html.includes('content="noindex, nofollow"'), "homepage must be noindex");
assert(!html.includes("Open the app"), "header must not link to the app");
assert(!html.includes("Explore Masis"), "header button label must be Masis");
assert(headers.includes("X-Robots-Tag: noindex, nofollow"), "X-Robots-Tag noindex missing");
assert(!read("public/robots.txt").includes("Sitemap:"), "do not advertise a sitemap while the site is noindex");
assert(appLinks.every((href) => href === config.appUrl), "application links must match site.config.json appUrl");
assert(!html.includes("app.masis.au"), "do not link app.masis.au yet");
assert(!/style\s*=/.test(html), "remove inline style attributes");
assert(!/<script(?![^>]*\bsrc=)/.test(html), "remove inline scripts");
assert(!html.includes("fonts.googleapis.com") && !html.includes("fonts.gstatic.com"), "serve fonts locally");
assert(html.includes('rel="canonical" href="https://masis.au/"'), "canonical URL missing");
assert(html.includes("https://masis.au/assets/og.png"), "Open Graph image missing");
assert(html.includes("Any goal is possible"), "homepage headline missing");
for (const id of ["strength", "tir", "run", "food", "progress", "devices"]) {
  assert(html.includes(`id="${id}"`) && html.includes(`href="#${id}"`), `section or menu link missing: ${id}`);
}
assert(css.includes("/assets/fonts/InterVariable.woff2"), "local Inter font missing from CSS");
assert(css.includes("/assets/fonts/chakra-petch-latin-600-normal.woff2"), "local Chakra Petch font missing from CSS");
assert(headers.includes("Content-Security-Policy:") && !headers.includes("unsafe-inline"), "strict CSP missing");
assert(headers.includes("X-Content-Type-Options: nosniff"), "nosniff missing");
assert(headers.includes("X-Frame-Options: DENY"), "X-Frame-Options missing");
assert(headers.includes("frame-ancestors 'none'"), "frame-ancestors missing");
assert(headers.includes("Referrer-Policy:"), "Referrer-Policy missing");
assert(headers.includes("Permissions-Policy:"), "Permissions-Policy missing");
assert(!headers.includes("includeSubDomains"), "do not set HSTS includeSubDomains");
assert(wrangler.includes('"directory": "./public"'), "assets.directory missing");
assert(wrangler.includes('"not_found_handling": "404-page"'), "404 page handling missing");
assert(!wrangler.includes("single-page-application"), "do not use SPA fallback");
assert(wrangler.includes('"custom_domain": true'), "custom domain missing");
assert(wrangler.includes("masis.au"), "primary domain missing");
assert(!/"main"\s*:/.test(wrangler), "do not add a Worker entry script");
assert(!wrangler.includes("mrbakes.au"), "do not configure mrbakes.au on this Worker");
assert(!wrangler.includes("app.masis.au"), "do not configure app.masis.au yet");

for (const file of [
  "public/404.html",
  "public/robots.txt",
  "public/site.js",
  "public/favicon.svg",
  "public/favicon-32.png",
  "public/apple-touch-icon.png",
  "public/assets/og.png",
  "public/assets/symbol-white.svg",
  "public/assets/lockup-horizontal-white.svg",
  "public/assets/fonts/InterVariable.woff2",
  "public/assets/fonts/OFL.txt",
  "public/assets/fonts/chakra-petch-latin-600-normal.woff2",
  "public/assets/fonts/OFL-ChakraPetch.txt",
]) {
  assert(existsSync(join(root, file)), `missing ${file}`);
}

if (failures.length > 0) {
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}

console.log("check ok");
