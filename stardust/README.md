# Site guide — www.cpsenergy.com → main--b58953e7--aemcoder.aem.live

> Generated 2026-12-17 by `stardust/scripts/rollout/site-index.mjs` from the run's records. Edits here are
> overwritten; re-run it after changing the site. Read this first, then the files it points to.

This site was produced by an automated, AI-driven stardust run — a same-design migration: the old site's design was kept and only the platform changed, 2026-12-17. No person reviewed every detail; the decisions and checks are recorded in this folder and summarised below.

- **Pages:** 7 pages in `content/` (7 verified), plus 3 other documents (/drafts/foundation-shell, /footer, /nav).
- **Blocks:** 18 in `blocks/`. **Redirects:** 8 rows in `stardust/redirects.tsv`.

These lists hold what the run recorded. They are a starting point, not a full audit: for a go-live or quality question,
check the code and `content/` too (stray files, hard-coded hosts, scripts that call into `stardust/`).

## Ask your agent

Open this repository with a coding agent; it reads this guide first. For example:

- "What is left before we can go live?"
- "Which pages use the `cps-card-teaser` block, and what do I re-check if I change it?"
- "Build a new `about` page from `design/`, using only declared looks."
- "Where does this site deliberately differ from www.cpsenergy.com, and why?"
- "Which features ship in an interim form, and what does each one need?"
- "Add a block for a customer quote, with its contract in `design/components/`."
- "What did `/en/about-us` contain on the old site?"
- "Where do the old URLs that changed now go?"

## Open before go-live

- Sign-in: confirm the production sign-in endpoint for the Manage My Account forms (interim: the forms post to today's CPS Energy endpoint).
- Tags and analytics: choose which tags, property ids and analytics CNAME go live on the new host (interim: none loaded).
- Personalisation: keep Adobe Target offers? (interim: the captured default offer ships as content).
- About Us carries a link to `awsqacms.cpsenergy.com` (a QA host, not public) — copied verbatim from the live page; correct it at the source of truth.
- Pages beyond these 7 still open on www.cpsenergy.com; extend the migration to bring them over.

Dynamic features shipped in an interim form or waiting on the owner (`stardust/dynamic-features.md`):

| Feature | Status | Decision |
|---|---|---|
| AEM settings objects (adobeDataLayer, Granite, CQ) | interim | none — AEM runtime globals have no consumer on the migrated pages; reason recorded, unfreeze if a widget needs one |
| GET /libs/granite/csrf/token.json | interim | none — AEM CSRF plumbing for the login form; no consumer on EDS |
| POST /rest/v1/delivery (Adobe Target offers, home only) | scaffolded-awaiting-owner | owner: personalisation on the new host? Interim: the captured default offer (STEP banner) ships as content |
| Manage My Account sign-in forms (mmaLogin header dropdown, appLogin home panel) | interim | owner: production sign-in endpoint on the new host. Interim (named assumption): UI rebuilt verbatim; the form posts to the source's existing sign-in endpoint exactly as today — the new host stores no… |
| Adobe Launch, Adobe Analytics/ECID (incl. first-party CNAME), Cloudflare insights, VoC su… | scaffolded-awaiting-owner | owner: which tags run on the new host, property ids, CNAME — scaffolded off (martech only on request) |
| iframe without src (runtime-injected, tag manager) | scaffolded-awaiting-owner | belongs to the tag stack (row 6); no visible content |
| gt-link-overlay "modal trigger" | interim | none — inspection: a full-card link overlay to an ordinary page (outage-center, ways-to-pay…), not a modal; ships as a plain link |
| sign-in / account links (Manage My Account, Log In) | interim | none — links kept pointing at the source's account app |

## Deliberate differences from the old site

Anything not listed here was meant to match the old site; a difference that is not listed is a defect.

- **Decision:** E2 link audit — named decision (2026-12-17) (`stardust/direction.md`)

## Blocks as delivered

Counted from the delivered `content/` documents. Each block's contract is `design/components/<name>.json`
(parts, author fields, looks). A variant marked `*` is used in content but not declared there; one marked `†` is
migration debt: a one-off look reproduced from the old site on the pages `stardust/replica/design-debt.json` lists.
Which page uses what: `stardust/site-index.json`, or
`node stardust/scripts/rollout/site-index.mjs --pages-using <block>`.

| Block | What it is | Pages | Variants used |
|---|---|---|---|
| cps-card-teaser | live image-on-top teaser cards | 2 | — |
| home-hero | the live home hero row | 1 | — |
| icon-card | the live "gray icon tile" grid | 1 | — |
| icon-tile | The overlay's accessible name, as live | 2 | — |
| image-tile | tile hub grid | 2 | cards, teasers |
| link-list | link hub | 1 | — |
| promo-columns | linked promo images side by side, then a centred title with hairlines and a body text | 1 | — |
| row-tile | live icon row tile | 1 | — |
| title-bar | page title band | 1 | — |
| two-column | two authored cells side by side | 1 | wide-right |
| video-embed |  | 1 | rule-below |

In `blocks/` but used by no content document: cards, columns, hero, widget.

No contract in `design/components/`: cards, columns, hero, widget.

## Building something new

Build new pages and blocks from the design system in `design/`, not from the old site or another block's CSS.

- **Intent and rules:** `design/DESIGN.md` and `design/PRODUCT.md`.
- **Values:** the tokens in `design/tokens/`, used through `styles/tokens.css`. Never hard-code a value a token holds; after a token change, regenerate with `node stardust/scripts/stardust/design-tokens.mjs css`.
- **Blocks:** reuse a block and its declared looks before writing a new one; its contract lists the parts and the fields an author fills. Never put a `†` look on a new page.
- **A new block gets a contract:** `node stardust/scripts/stardust/design-seed.mjs blocks` drafts one for each block folder without it; complete it before the block ships.
- **Before shipping:** `node stardust/scripts/stardust/design-validate.mjs design --drift --content content` compares each contract with its block's CSS and flags debt looks on pages the register does not list; the `*` marks above add what authors put in content.

Page types (`design/context.json`):

| Page type | What it is | Built from |
|---|---|---|
| about | — | — |
| card-hub | — | — |
| landing | — | — |
| link-hub | — | — |
| promo-hub | — | — |
| tile-hub | — | — |

## Where to look

| Question | Read |
|---|---|
| What is left to do, and what was verified | `stardust/rollout/report.md` |
| Why the site is built the way it is | `stardust/direction.md`, `stardust/eds-conversion-log.md` |
| What happened, day by day | `stardust/journal.md` |
| How to build a new page or block | `design/`, § Building something new above |
| How a block is authored | `design/components/<name>.md` |
| Which pages use a block, which blocks a page uses | `stardust/site-index.json`, `content/` |
| Forms, search, listings, embeds | `stardust/dynamic-features.md`, `stardust/qa/dynamics-report.md` |
| Where an old URL went | `stardust/redirects.tsv` |
| What the old page contained | `stardust/current/pages` |
| How a page was compared with the old one | `stardust/replica/gates` |

When a record under `stardust/` and the code or `content/` disagree, the code and `content/` are what was delivered;
the records describe the plan and the checks at the time.

## Words the records use

| Term | Meaning |
|---|---|
| archetype | the one page per template that was rebuilt and checked first; the other pages of the template follow it |
| template | a group of source pages sharing one layout; also the `Template` page metadata |
| sibling | a page rendered from its template's archetype (Path A′) rather than rebuilt on its own |
| Path A / A′ / B | how a page was rendered: approved archetype / sibling of an archetype / one-off render |
| canon | the shared design decisions (chrome, buttons, cards, tokens) every page reuses |
| chrome | the header and footer, authored as the `nav` and `footer` documents |
| register | the inconsistency register: the only design changes a same-design migration was allowed to make |
| residual | a measured difference from the source that was accepted, with the reason recorded |
| gate | an automated comparison of the new page with the source (pixels, text, layout) that had to pass |
| round, iter | one gate attempt; `iter3` is the third |
| Δh | page height difference between source and new page, in pixels |
| unit | a repeated element (a card, a row) whose copies were checked one by one |
| interim | works now, with a simpler mechanism than the source (for example authored rows instead of a feed) |
| scaffolded-awaiting-owner | built and switched off until the owner supplies something (an endpoint, an id, a decision) |
| decided-out | deliberately not rebuilt (for example a signed-in area that stays on the old application) |
| content-pending | code delivered, page content not yet imported |
| EW1–EW10 | editability rules: block code moves authored elements instead of rebuilding them, so the editor keeps working |
| source parity | a quality finding the old site has too; recorded, not fixed by the migration |
| contract | a block's entry in `design/components/`: its parts, the fields an author fills, its looks |
| look | a declared visual variant of a block, set by a class on the block in content |
| migration debt | a one-off look reproduced from the old site on listed pages only; new content never uses it |

## What the repo still needs from `stardust/`

- `stardust/` is listed in `.hlxignore`: nothing in it is served or loaded by a page.
- `npm run lint:breakpoints` runs `node stardust/scripts/replica/breakpoint-lint.mjs`: keep that file, or remove the script from `package.json`.
- `npm run lint:tokens` runs `node stardust/scripts/stardust/design-tokens.mjs check`: keep that file, or remove the script from `package.json`.
- Everything else is records and evidence. Keep it while questions about the migration are likely: it is what an agent reads to answer them.
- To re-run the checks, install the stardust plugin (`adobe/skills`) and run its `qa` skill against the live site. The comparison gates measure against the old site, so they only work while it is still online.
- `stardust/learnings.md` holds notes for the tool's maintainers (4 pending), not open items for this site.
