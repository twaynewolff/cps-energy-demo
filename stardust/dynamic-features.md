<!-- stardust:provenance
  writtenBy: stardust:dynamics (via replica Phase 2, hands-off)
  writtenAt: 2026-12-17T17:02:17Z
  readArtifacts:
    - stardust/current/_dynamics.json
    - stardust/dynamics/dynamic-features.generated-plan.json
  synthesizedInputs: []
  stardustVersion: 1.0.0
-->
# Dynamic features — CPS Energy (7-page replica)

## Listings contract
none — no listing blocks on the 7 pages. The search widget reads /query-index.json (title, description, path) built from helix-query.yaml over the migrated pages.

## Features
| # | id | feature | class | reach | disposition | target | reproducibility | status | pattern | decision / owner | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-cms-settings | AEM settings objects (adobeDataLayer, Granite, CQ) | A | 6/6 | static-snapshot | content | self | interim | read-settings | none — AEM runtime globals have no consumer on the migrated pages; reason recorded, unfreeze if a widget needs one | _dynamics.json |
| 2 | d-csrf-token | GET /libs/granite/csrf/token.json | D | 7/7 | static-snapshot | content | self | interim | read-settings | none — AEM CSRF plumbing for the login form; no consumer on EDS | dead on target (404) |
| 3 | a-delivery-api | POST /rest/v1/delivery (Adobe Target offers, home only) | A | 1/7 | static-snapshot | content | needs-business-decision | scaffolded-awaiting-owner | off-origin-data | owner: personalisation on the new host? Interim: the captured default offer (STEP banner) ships as content | dead on target (404) |
| 4 | f-login | Manage My Account sign-in forms (mmaLogin header dropdown, appLogin home panel) | F | 7/7 | rebuild-native | block | needs-backend | interim | forms | owner: production sign-in endpoint on the new host. Interim (named assumption): UI rebuilt verbatim; the form posts to the source's existing sign-in endpoint exactly as today — the new host stores nothing | 5/6 + 1/6 |
| 5 | s-site-search | header search → /content/corporate/en/search.html | S | 7/7 | repoint-to-source | widget | self | done | — | none — the header forms submit to the source search page exactly as the source header does (header-parity submit state); /query-index.json (7 pages) stays built for a later in-site search | 6/6 |
| 6 | t-tags | Adobe Launch, Adobe Analytics/ECID (incl. first-party CNAME), Cloudflare insights, VoC survey badge, ad pixel, google.com/gstatic/jnn-pa hosts, yt3.ggpht.com | T | 6/6 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | owner: which tags run on the new host, property ids, CNAME — scaffolded off (martech only on request) | 3rd-party hosts 11–19/page |
| 7 | v-youtube | YouTube video (About Us intro) | V | 1/7 | embed-passthrough | content | self | done | media-as-url | none — public player id | about-us |
| 8 | v-iframe-runtime | iframe without src (runtime-injected, tag manager) | V | 6/6 | embed-passthrough | embed | needs-human-capture | scaffolded-awaiting-owner | embed-passthrough | belongs to the tag stack (row 6); no visible content | 6/6 |
| 9 | m-card-overlay | gt-link-overlay "modal trigger" | M | 3/7 | static-snapshot | content | self | interim | — | none — inspection: a full-card link overlay to an ordinary page (outage-center, ways-to-pay…), not a modal; ships as a plain link | evidence urls |
| 10 | x-account-links | sign-in / account links (Manage My Account, Log In) | X | 7/7 | rebuild-native | content | self | interim | — | none — links kept pointing at the source's account app | 6/6 |

## Decision batch
One message to the owner (hands-off: each is a named assumption, interim tier shipped):
1. **Sign-in backend** (row 4): which endpoint should the sign-in forms post to on the new host? Interim: the existing CPS Energy sign-in endpoint, unchanged.
2. **Tags and analytics** (rows 6, 8): which tags, property ids and the analytics CNAME go live on the new host? Interim: none loaded.
3. **Personalisation** (row 3): keep Adobe Target offers? Interim: the captured default offer ships as content.

## Register (decided-out)
| feature | reason | production statement |
|---|---|---|
| — | none | — |
