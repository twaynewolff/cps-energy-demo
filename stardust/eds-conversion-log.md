# EDS conversion log — CPS Energy replica

## 2026-12-17T18:04:30Z — publish decision

Decision (made by the run's owner before the run, recorded once): **publish**. Every delivered page, the redirects sheet and the chrome documents (nav, footer and their locale variants) go live on the aem.live origin (deploy-batch.mjs without --no-publish, or POST https://admin.hlx.page/live/…).
Preview: https://main--b58953e7--aemcoder.aem.page/ · Live: https://main--b58953e7--aemcoder.aem.live/

## 2026-12-17T18:40:00Z — C-deliver unit foundation (C0)

- Styles: `styles/styles.css` lifted from canon.css § 2–3 (base, `.content-wrap` shell = `main`, mobile-first 768/992/1200), boilerplate structural layer kept (body gate, header reservation `--nav-height` 82 / 161 at ≥ 1200). Tokens: canon `:root` → `design/tokens` (`design-tokens.mjs from-css --force`) → `styles/tokens.css`, linked in `head.html` (and `404.html`); `lint:tokens` + `lint:breakpoints` wired into `npm run lint` (exit 0).
- Fonts: Roboto self-hosted (OFL) in `fonts/`, static 400/500/700 faces as live, in `styles/fonts.css`; `roboto-fallback` metric face in styles.css (`local("Arial"), local("Liberation Sans")`). Boilerplate roboto/roboto-condensed files removed.
- Favicon: **WARNING — the source serves no favicon** (none captured); the boilerplate default `favicon.ico` is kept, not invented. Owner to supply one if wanted.
- Header block: template-slotted from the gated canon chrome — mobile bar (< 1200), navy masthead (≥ 1200), mega-menu click panels (one open at a time, Escape closes), off-canvas drawer (hamburger, .25s slide), MMA pill + hidden sign-in (non-home; home hides it via `no-mma`), mobile contact dropdown, header search widget (dynamic-features row 5: three forms, results from `/query-index.json` in-widget; the index itself is D2's `helix-query.yaml`). Footer block: link columns + legal bar.
- Nav/footer documents: `content/nav.html` (brand, 6 panel sections, tools, contact, account + `Robots noindex`), `content/footer.html` (columns, bar + `Robots noindex`); logos/social icons uploaded to DA `media/chrome/` (7). In-scope links root-relative; out-of-scope links point at www.cpsenergy.com. PUT → preview → live via deploy-batch; `.plain.html` 200, 0 about:error, 0 `/img/`.
- Decode tier: chrome template-slotted.
- Gate (preview origin, shell fixture `/drafts/foundation-shell`, previewed not published): shell pixel 1440 0.37 % / 360 0.17 %; crop header 0.09 % / 0.00 %, footer 0.46 % / 0.18 %; chrome-parity 0 deltas both widths. Frozen: `stardust/rollout/foundation-freeze.json` (24 files).
- Lint: 0 errors.

## 2026-12-17 — C-archetype en-construction-and-renovation-html
- Tier: reconstructive (icon-card block, repeat group). Published live. Gate preview 1440 0.17 % / 360 1.22 % (aligned 0.44 %), Δh ≤ 1, clipped 0.
- Override (content only): live overlay aria-labels carry a literal `<br>` with spaces the pipeline strips (2 links/width). Visible CTAs and hrefs present.

## 2026-12-17 — C-archetype en-my-business-html
- Tier: reconstructive (title-bar, image-tile; image-tile column-flow ceil(n/3) so en-customer-support-html reuses it). Published live. Gate preview 1440 0.14 % / 360 0.61 % aligned, Δh 0, clipped 0; chrome parity 0 deltas both widths.
- 360 override (content only): mobile-bar links classified as chrome on the EDS side.

## 2026-12-17 — C-archetype en-work-with-us-html
- Tier: template-slotted (promo-columns: linked image cells → columns, heading → hairline title, rest → text). Published live. Gate preview 1440 0.19 % / 360 0.10 %, Δh 0, clipped 0; crop header 0.09 % / 0.00 %, footer 0.45 % / 0.15 %; chrome parity 1440 0 deltas, 360 1 region-box delta (live auto-detected div 80 px vs build <header> 82 px incl. the 2 px rule; header crop 100 %).
- Content deviation: the source page has no <h1>; "Let's Work Together" (live h3) authored as the page h1 to satisfy delivery-lint P0, styled 24 px as the live h3 in block CSS (gate: 0 missing/extra headings).
- 360 override (content only): mobile-bar links classified as chrome on the EDS side (known, queued).

## 2026-12-17 — C-archetype en-my-home-html
- Tier: intro row template-slotted, columns reconstructive (link-list block: banner + 3 columns of orange-headed link lists, caret bullets in CSS). Published live. Gate preview 1440 0.39 % / 360 0.22 %, Δh 0, clipped 0; crop header 0.09 % / 0.00 %, footer 0.48 % / 0.37 %; chrome parity 1440 0 deltas, 360 1 region-box delta (live auto-detected 80px bar vs build <header> 82px incl. rule; crop 100 % match).
- h1: the source body has no h1 (title baked into the banner image); authored `<h1>` = the banner alt "Resources for My Home", visually hidden, so delivery-lint's one-h1 rule holds (block-roundtrip 🟠 EXTRA heading, accepted).
- Out-of-scope list targets repointed to https://www.cpsenergy.com/content/corporate/… (as en-my-business-html).
- 360 override (content only): shared header mobile-bar links classified as chrome on the EDS side (queued request).
- Local qa-gate harness: 3 non-structural FAILs (chrome DA images broken on localhost, units heuristic 2 vs 3 columns, 1100px banner read as cap) — harness artifacts; published gate passes.

## 2026-12-17T19:05:00Z — C-deliver unit archetype-en-about-us-html (/en/about-us)

- Blocks (5, authored generic for reuse by en-html): `video-embed` (copy + lone video-host link in one cell → lt3 copy 1/3 + player 2/3; same-src YouTube iframe 710x410 = captureState restoreAtDelivery "same-src live embed"; option `rule-below`), `two-column` (lt0 1/2+1/2, option `wide-right` = lt3), `icon-tile` (gray tiles, 4-up grid >= 992 so 8 rows wrap to two lines for the home page; label link unwrapped into a tile overlay whose aria-label keeps the live literal " <br>"), `row-tile` (tiles split into two top-to-bottom columns, card-as-link), `cps-card-teaser` (roles by content: heading before picture = navy banner (home), heading after = card title (home h5), bold-only p = pre-title (about), link-only p = CTA; 3 rows → `thirds`, else `quarters`).
- Decode tier: video-embed / two-column template-slotted; icon-tile, row-tile, cps-card-teaser reconstructive (roles by content).
- davids-model 🟡 D1 justified: video-embed's single cell holds the intro copy + the video link on purpose (a lone link cell is 🔴 D1; scripts.js auto-blocking is frozen → foundation request).
- Default content (section titles, mission statement, core-values image, helpful links) styled through section styles `intro` / `mission` / `titled` — scoped override in two-column.css until the foundation adopts it (foundation-requests.md).
- Content: the live blank `<p>&nbsp;</p>` lines in two row tiles are dropped by the DA pipeline (as are `<p><br></p>`); authored as a zero-width-space paragraph, which survives and keeps the live line. A `<br>` inside `<strong>` is dropped too → authored after it.
- Media: 22 images → DA media/about-us (da-media-upload manifest); row-tile arrow is decorative CSS (blocks/row-tile/arrow-right.svg).
- Gates (preview origin): 1440 0.22% Δh 0 PASS; 360 aligned 0.55% (unaligned 1.14%, 5 sub-pixel steps) Δh 1, content MISSING 2 = shared header mobile bar (override, queued); crop header 0.09%/0.00%, footer 0.45%/0.18%; chrome parity 0 deltas 1440, 360 REGION BOX +2px (header rule, known).

## 2026-12-17 — C-deliver cluster en-my-business-html: sibling en-customer-support-html
- Path A′ sibling; variance probe exit 2 (no title bar, cps-card teaser family) → image-tile variants `cards` + `teasers` (CSS only, scoped `.image-tile.cards`); two image-tile blocks = the two live cq-colctrl rows. Archetype re-gated unchanged (1440 0.14 % / 360 0.61 %).
- Tier: reconstructive (image-tile encoder reused). Published live. Gate preview 1440 0.24 % / 360 0.17 % aligned, Δh 0 / −1, clipped 0.
- Content deviation: no main <h1> on the source (its h1 is the header MMA panel); "Other Helpful Links" (live p.h3) authored as <h1>, styled as the live title bar.
- 360 override (content only): mobile-bar links classified as chrome on the EDS side (known, queued).

## 2026-12-17 — C-archetype en-html (/en, home)
- Blocks: `home-hero` (new, template-slotted: linked STEP banner 8/12 + Manage My Account panel 4/12 from 1200px; roles by content — picture → banner, first heading → panel title, list → account links, a second heading + what follows → hidden logged-in state; form chrome generated, @ew-exempt, posts to the source MMA endpoint like the header form — dynamic-features row 4 interim). Reused unchanged: `cps-card-teaser` (help row: heading before picture = navy banner, 3 rows → thirds; Learn More row: 4 → quarters), `icon-tile` (authored as TWO 4-row blocks = live two cols-4 rows; one 8-row block put a 16px flex gap between rows at 360, Δh +16).
- Default content via section styles `home-help` (sr-only page headings, 15px col gutter, 17.14px spacer, first-column spacer line as ::after), `home-links` (46px spacer), `home-learn` (full-width navy "Learn More:" banner) — scoped override in home-hero.css, foundation request queued.
- h1: live has two h1 (sr-only "Welcome to CPS Energy!" + visible "Manage My Account" h1.h3); one-h1 rule → the visible one stays h1, the sr-only one authored as h2 (content deviation, gate 0 missing headings).
- Logged-in panel "Click here to log out" live href javascript:void(0) → authored "#" (no session on the new host). captureState empty (no restoreAtDelivery entries).
- Media: 16 images → DA media/home. Published live. Gate preview 1440 0.30 % Δh 0 / 360 0.19 % Δh 0, clipped 0; crop header 0.09 % / 0.00 %, footer 0.42 % / 0.15 %; chrome parity 1440 0 deltas, 360 REGION BOX +2px (known). 360 override (content only): shared header mobile-bar links (known, queued). ai-readability code 100 %.

## D-site
- Redirects sheet published live (9 rows: 7 `.html` → extensionless, `/` and `/index.html` → `/en`). Served sitemap 7 urls = coverage. DA block library published (11 blocks, 6 templates).
