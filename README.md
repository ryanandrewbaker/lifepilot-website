# Masis marketing

Public homepage for [masis.au](https://masis.au). It is a static site on Cloudflare Workers Static Assets, in its own repository. The application is at `https://app.masis.au`. The old address, `https://lifepilot.mrbakes.au`, still works and redirects there.

## Masis repository family

**You are here:** [lifepilot-website](https://github.com/ryanandrewbaker/lifepilot-website) — public marketing website.

The Masis product spans four repositories:

- [lifepilot](https://github.com/ryanandrewbaker/lifepilot) — backend, web application, PostgreSQL, shared contracts and canonical documentation.
- [lifepilot-apple](https://github.com/ryanandrewbaker/lifepilot-apple) — native iOS, watchOS and HealthKit.
- [openGym](https://github.com/ryanandrewbaker/openGym) (`lifepilot-integration` branch) — no longer runs workouts ([MASIS-305](https://masis-app.atlassian.net/browse/MASIS-305)), but is not fully decommissioned ([MASIS-397](https://masis-app.atlassian.net/browse/MASIS-397)).
- [lifepilot-website](https://github.com/ryanandrewbaker/lifepilot-website) — public marketing website.

## Development guardrails

Development work is tracked in the [MASIS Jira project](https://masis-app.atlassian.net/jira/software/projects/MASIS). **Code and configuration changes require an existing Jira issue key.** Read-only investigation and design discussion are permitted without an issue.

The [Definition of Ready](https://masis-app.atlassian.net/wiki/spaces/MASIS/pages/327681/Masis+Definition+of+Ready) and explicit user approval govern when implementation may start (including Jira status transition and read-back). While an issue is **In Progress**, an agent continues only when Jira history and the approved readiness baseline still apply. **Review and Test** is review-only; further edits require authorised return to **In Progress** for rework.

Assess impact across `lifepilot`, `lifepilot-apple` and `lifepilot-website`; change only what the issue requires. **Resolved** (Done on the board) requires applicable verification, independent review and evidence on the issue — **Resolved is not Released**. Production, TestFlight and public website deployment need separate authorisation.

This README summarises the guardrails. Authoritative policy and workflow detail:

- [`AGENTS.md`](AGENTS.md) — delivery rules for every coding agent and tool
- [`.agents/skills`](.agents/skills) — procedures for refinement, delivery, review and release
- [Definition of Ready](https://masis-app.atlassian.net/wiki/spaces/MASIS/pages/327681/Masis+Definition+of+Ready)
- [Definition of Done](https://masis-app.atlassian.net/wiki/spaces/MASIS/pages/524289/Masis+Definition+of+Done)

## Local development

```bash
npm install
npm run dev
```

Wrangler serves `public/` locally. There is no framework build.

`npm run check` confirms the application link matches `site.config.json`, the page sends `noindex`, the page can use a strict Content Security Policy, the fonts are local, and this Worker does not claim `app.masis.au` or `mrbakes.au`.

The site is marked `noindex, nofollow` in the page metadata, `X-Robots-Tag`, and it no longer publishes a sitemap. Crawlers are still allowed to fetch the page so they can see that tag.

## Deploy

The Cloudflare account must already be logged in (`npx wrangler login`) and the `masis.au` zone must be active. Deployment attaches `masis.au` as a Worker Custom Domain. Cloudflare creates that DNS record and the certificate. Do not change records on `mrbakes.au`.

```bash
npm run deploy:dry-run
npm run deploy
```

This Worker does not serve `app.masis.au`. The application uses that address and is set up separately.

## Dashboard steps still required

Wrangler attached `masis.au` and Cloudflare issued its certificate. The logged-in token can deploy Workers, but it cannot edit zone DNS, Redirect Rules, or SSL/TLS settings. These two dashboard actions are still required. Do not change any record on `mrbakes.au`.

**HTTPS-only.** In the `masis.au` zone, open **SSL/TLS** → **Edge Certificates** and turn on **Always Use HTTPS**. Leave HSTS `includeSubDomains` and preload off unless every `masis.au` address has been checked first, including `app.masis.au`.

## www.masis.au

Of the two dashboard actions above, this one is done: `www.masis.au` redirects to `https://masis.au`. The Wrangler login cannot create Redirect Rules or DNS records, so if the redirect ever needs to be recreated, use the dashboard:

1. In the `masis.au` zone, open **DNS** → **Records** → **Add record**.
2. Type **A**, name **www**, IPv4 address **192.0.2.0**, proxy status **Proxied**. Save. `192.0.2.0` is a placeholder; proxied traffic never reaches it.
3. Open **Rules** → **Overview** → **Redirect Rules** → **Create rule**.
4. Name it `www to apex`.
5. If incoming requests match: **Custom filter expression** `(http.host eq "www.masis.au")`.
6. Then: **Dynamic**, status code **301**, preserve query string.
7. Expression: `concat("https://masis.au", http.request.uri.path)`.
8. Deploy the rule.

Do not enable HSTS `includeSubDomains` or preload without checking every `masis.au` address first, including `app.masis.au`.

## Change the application link

`site.config.json` is the source of truth for the in-app destination. Today that is `https://lifepilot.mrbakes.au/today`, used by the closing **Open Masis** button. Update `appUrl` and that `href` together. `npm run check` fails if they diverge. That address redirects to `https://app.masis.au`. Do not change the button until Ryan asks for it.

## Rollback

```bash
npx wrangler deployments list
npx wrangler rollback
```

Rollback restores the previous Worker version of this site. It does not roll back DNS, certificates, or the www Redirect Rule, and it does not affect the application.

## Design

The homepage, tokens and copy rules come from the [Masis marketing design system](https://claude.ai/artifact/BYntmaUWULNYm69opnvyZw) (MASIS-377). `public/styles.css` holds the tokens first, then the components. The app has its own design system in `lifepilot`.

The copy sells the feeling, not the feature list. The figures and the conversations with Tir are examples, and the footer says so. The app screens are drawn in the page from the current iPhone, iPad and Watch layouts, so there are no screenshots. Redraw them when those screens change. The Mount Ararat symbol and horizontal lockup are the approved SVG files, unchanged.

`public/assets/og.png` is the sharing image. Update it when the headline changes.

## Scope

This repository does not deploy the LifePilot web application, the Apple apps, or any API. It does not use KV, R2, D1, or a Worker script for normal page requests.
