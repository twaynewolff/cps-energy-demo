# Journal — CPS Energy replica migration

Chronological log of every prompt execution. Most recent at the bottom.
See `skills/stardust/reference/journal-format.md` for entry format.

---

## 2026-12-17T16:59:56Z — replica extract (--prep --dynamics, 7 planned pages)

**Prompt:** Hands-off same-design migration of 7 cpsenergy.com pages to AEM Edge Delivery; publish decided.

**Decisions:**
- Crawled exactly the 7 site-plan URLs (crawl.mjs --pages, STARDUST_STEALTH=0, concurrency 3); 7/7 live, technique chrome, no bot wall.
- Vision check: all 7 ok. The crawler's DUP flags on customer-support and construction-and-renovation were false positives (main hash collided on shared chrome; pages are visually and textually distinct) — cleared, recorded in _signals.duplicateOfCleared.
- Page types (6 archetypes): landing (en-html), about (en-about-us-html), link-hub (en-my-home-html), tile-hub (en-my-business-html rep + en-customer-support-html), promo-hub (en-work-with-us-html), card-hub (en-construction-and-renovation-html).
- Fonts: Roboto (Google Fonts, open) self-hosted as captured; the Helvetica stack is a system font; the Mallory @font-face files 404 on the origin and never render.
- Content cap: 1200px content max-width (cap-probe; shell fluid on all but home).

**Artifacts touched:**
- stardust/current/ — created (pages, screenshots, _crawl-log, _computed-styles, _brand-extraction, design/, brand-review.html)
- stardust/state.json, stardust/migration.json, stardust/replica/sizing.json — created

**Findings worth flagging:**
- The site has no favicon link and /favicon.ico is unreachable; most section headings are styled divs, not h-tags.

## 2026-12-17T17:02:26Z — replica preserve-direction

**Prompt:** Phase 2 — promote the captured spec, register, dynamics triage.

**Decisions:**
- stardust/current/design/ promoted byte for byte to design/ (+ root DESIGN.md/PRODUCT.md links; .hlxignore lists them); validator 0 errors.
- Register empty — pure replica (hands-off adopts no audit items; no proprietary fonts).
- Dynamics: 22 findings curated into 10 rows, every row has a disposition; 3 owner decisions recorded as named assumptions (sign-in endpoint, tags, personalisation). The "modal trigger" was a card link overlay. Search ships as a header widget over the migrated corpus (no extra page — scope fixed).

**Artifacts touched:**
- design/, DESIGN.md, PRODUCT.md, stardust/direction.md, stardust/replica/inconsistency-register.md — created
- stardust/current/_dynamics.json, stardust/dynamics/, stardust/dynamic-features.md, stardust/dynamic-features-plan.md — created

## 2026-12-17T18:04:02Z — replica recreate + source-fidelity-gate

**Prompt:** Phases 3–4 — one archetype per page type, measured gate at 1440 and 360.

**Decisions:**
- Six archetype prototypes authored by one subagent each (home first: shared canon.css/canon.js chrome; then five in parallel); every browser instrument through run-bg's shared slot queue, STARDUST_STEALTH=0.
- Gate (aligned pixel / Δh): en-html 0.03%/0 · 0.22%/0; en-about-us-html 0.14%/0 · 0.51%/1; en-my-home-html 0.02%/0 · 0.02%/0; en-my-business-html 0.03%/0 · 0.04%/0; en-work-with-us-html 0.03%/0 · 0.00%/0; en-construction-and-renovation-html 0.07%/0 · 0.28%/1. content-diff 0/0, clipped 0, no overflow everywhere.
- Content cap: a shared wrapper fix (div.mm-page, role=navigation menu row, role=contentinfo footer) made all six pass cap-probe at 2560, run with --build-main ".content-wrap" (without it the build side falls back to body, where the hidden Manage My Account panel holds 17% of the text).
- Interaction parity: mega-menu click panels (1440), off-canvas hamburger (360), MMA pill focus transition, hover colours — implemented from motion-observe; the live page-slide on hamburger open is flagged for delivery.
- Prototype tables: gate-all --stage prototype 6/6 PASS at 1440 and 360.
- Design-hook findings (Roboto/Helvetica, contrast, padding, heading levels) suppressed as replica-intentional in .impeccable/config.json.

**Artifacts touched:**
- stardust/prototypes/ (canon.css, canon.js, six <slug>-proposed.html + css), stardust/replica/{spec,gates,motion,progress.json}, stardust/chrome/ — created

## migrate plan, A-inventory, B-block, B2-dynamic — handoff opening (2026-12-17)

**Decisions:**
- migrate plan: 6 Path A archetypes rendered from <slug>-main.html copies (a <main> wrapper added for the renderer; logged as structural-wrap deviations); en-customer-support-html (Path A′ of en-my-business-html) deferred into C-deliver after its archetype unit.
- A-inventory: 7 pages, 6 templates. B-block: 11 blocks, 15 instances, representative-first plan. B2-dynamic: fresh detect matches the curated inventory (22 findings, 0 new rows).
- C0 foundation: header/footer blocks, styles, self-hosted Roboto, nav/footer documents published; shell gate 1440 0.37% / 360 0.17%, chrome parity 0 deltas; frozen (24 files). Favicon: source has none — boilerplate default kept.

## C-deliver units — archetypes, clusters, C-final opening (2026-12-17)

**Decisions:**
- Archetype units (preview origin, 1440 / 360 pixel): my-business 0.14/0.61, about-us 0.22/0.55, construction 0.17/1.22 (aligned 0.44), my-home 0.39/0.22, work-with-us 0.19/0.10, home 0.30/0.19. All 7 pages published live.
- Cluster en-my-business-html: en-customer-support-html rendered (A′ sibling), image-tile CSS-only variants cards/teasers; 0.24/0.17. Four single-page templates: cluster = archetype (0 siblings).
- 360 content-only override on every page: the mobile-bar header links are served inside `<header>` (chrome on the EDS side, outside the landmark live); crop header 0.00 %.
- C-final: foundation queue applied once — section styles moved verbatim from two-column.css / home-hero.css into styles/styles.css; header and video-autoblock lines closed with no change; foundation re-frozen; home and about-us re-gated on preview (pass).
- Live-host tables: 5/7 pass at 1440 and 360. Home and about-us wait for the live CDN to drop the pre-move styles.css (cached ~19:06Z, max-age 2 h; code sync and cache purge did not refresh it). Re-run `gate-all.mjs --only en-html,en-about-us-html --eds-host main--b58953e7--aemcoder.aem.live` at each width after ~21:10Z, then gate-all-wide, update-coverage --gate, C-deliver end.

## 2026-12-17T21:17Z — rollout C-deliver end (C-final)

**Decisions:**
- Live CDN refreshed styles/styles.css at 21:07Z; home and about-us re-gated on aem.live: 1440 0.30 % / 0.22 %, 360 0.19 % / 0.55 %, Δh ≤ 1.
- Live tables: 1440 6 PASS + construction via documented override; 360 7/7 via the mobile-bar header-link content override (MISSING 2, chrome inside `<header>` on EDS) — accept-residual recorded per page at 360.
- gate-all-wide (2560): 7/7 PASS, 0 over threshold. update-coverage --gate both widths 7/7 matched; foundation unchanged.

## 2026-12-17 — rollout D-site

**Decisions:**
- Root: the source root `/` serves the home page itself (200, same title as `/en.html`); it is not a separate planned page, so `/` and `/index.html` are redirect rows → `/en` instead of a root `index` document (keeps the roster at the 7 planned pages). `/` → 301 → `/en` 200 on aem.page and aem.live.
- Redirects sheet `/redirects.json` = `stardust/redirects.tsv` (7 `.html` → extensionless) + the 2 root rows; PUT, preview, live (helper `stardust/.work/rollout/probes/redirects-sheet.mjs`).
- Served sitemap 7 = assembled 7; `/nav`, `/footer` carry `robots noindex`. DA library: 11 blocks (13 variants), 6 templates, config library tab written.

## 2026-12-17 — rollout D2-dynamic

**Decisions:**
- Search index: `helix-query.yaml` committed (chrome, drafts, library excluded); after a per-page re-index, `/query-index.json` total 7.
- Header widget runs a `?q=` deep link (as the source's search.html?q= does), so the parity replay can drive it. The foundation manifest was re-frozen after this one header edit (24 files).
- The source search backend is reCAPTCHA-gated (500 to the automated browser), so no source count could be read: recorded as `environmentLimit`. The check asserts a known hit (`renovation` → /en/construction-and-renovation).
- Parity 5/5 PASS on aem.page. On aem.live the test network's edge cache still serves the previous header.js (2 h max-age; admin code/cache purges reach the origin CDN, not that cache). The live replay re-runs before H-report.
- Interim/owner rows unchanged: sign-in endpoint, tags, personalisation (named assumptions).

## 2026-12-17 — rollout E-full-site

**Decisions:**
- `verify.mjs --all` on aem.live: 7 checked, 7 verified, 0 failed (gate rows from C-final's all-1440 / all-360 tables).
- Headless render check on all 7 pages (every template's first page included) at 1440 and 360: body.appear, sections > 0, 0 page errors, 0 broken images, 14/14. No archetype carries `restoreAtDelivery` entries.

## 2026-12-17 — rollout E2-link-audit

**Decisions:**
- `localize-links --check` PASS (0 localizable); one in-scope long-form AEM path on my-business localized and the page redeployed live; redirects sheet republished (10 rows).
- href audit over the served nav, footer and 7 pages: 245 hrefs, 15 internal all 200, 230 external; 2 external not ok, both verbatim source hrefs (named in direction.md). No internal 404.

## 2026-12-17 — rollout F-optimize

**Decisions:**
- Baseline run-1: health 95, P2 seo/meta-description on my-home (the source carries "Use the right tools to lower your energy bill."; the import dropped it) → Description row restored, page redeployed live and re-indexed. Run-2: health 100/100, open P1 0 · P2 0 · P3 0; 7 source-parity P2s (no JSON-LD on the source either), informational.
- External sources: impeccable critique / audit are redesign craft (not applied to a replica); the marketing audit skills are not installed — gap noted, baseline only.

## 2026-12-17 — rollout G-aem

- autofix-aem dry-run: 0 candidates (no open fixable finding after F); nothing applied, nothing to re-deploy.

## 2026-12-17 — rollout H-report

**Decisions:**
- `stardust/rollout/report.md` written (summary block, parity table, Owner actions); `site-index.mjs` refreshed the site guide (AGENTS.md / README.md additions only). `stardust/learnings.md`: 4 pending entries.
- Live parity replay 4/5: the search deep-link check read the stale header.js the test network's edge still caches (max-age 7200); PASS on aem.page. Recorded as environmentLimit on the parity row — not a delivery defect (curl from the same host gets the current file).

## 2026-12-17 — rollout I-dashboard

**Decisions:**
- dashboard.mjs written. done-check gaps: `rollout_incomplete` (this phase) and `header_parity` (last compared on the prototype harness). Published-stage chrome-compare round 1 (aem.live, default root): 5 errors —
  - 4 × scroll-state at 1440: an instrument root mismatch. The source contract's root is the 48 px masthead `<header>` (top 16), but the default build root was the whole EDS `body>header` (161 px). The equivalent build element is `.cps-masthead`, measured at top 16 / h 48 at 1440 (0 at 360, where the source root is null too). The re-explore uses `--root .cps-masthead`.
  - search submit: a real fidelity gap. On the source, Enter submits to `/content/corporate/en/search.html?q=`, but the build intercepted it with an inline 7-page widget, which is an unregistered behaviour change. Fixed: the 3 header forms GET-submit to the source search page (like every out-of-scope target). Widget JS and CSS removed, foundation re-frozen (24 files), dynamics row 5 is now `repoint-to-source` (the D2 inline-search decision is superseded), and parity is 5/5 on aem.page.
- Live edge: browser module fetches send `Origin`, and aem.live keys that variant separately. It still serves the 18:31 header.js (etag ad1d2…, max-age 7200, rolls over ≈ 23:08Z) while curl gets the current one, and admin code/cache purges do not reach it. The live re-explore waits for that rollover.
- Edge rollover observed at 23:08:57Z (Origin-variant etag ad1d2… → 7191c…, serves the search.html submit). Live re-explore with `--root .cps-masthead --width 360,1440`: 4 controls at 1440 as in the contract, scroll states 48 px at top 16 as on the source, 0 at 360 as on the source. chrome-compare published stage `compare-2` (2 of 3 counted rounds): 0 errors, 0 warnings → stardust/chrome/header-parity.json.
- Dashboard regenerated (7/7 identified, prototyped, deployed, optimised). done-check `{"complete":true,"gaps":[]}`; advisories only (units_not_declared at 360/1440).

## 2026-12-17 — replica handoff

**Decisions:**
- Run complete: 7/7 pages live on aem.live, published-origin tables 7/7 at 1440/360, header parity PASS on the live origin, done-check complete with no gaps.
