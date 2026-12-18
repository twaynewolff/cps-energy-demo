<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-12-17T18:09:32.822Z · input stardust/.work/dynamics/b2/_dynamics.json (6 pages, 22 findings) · target probe https://main--b58953e7--aemcoder.aem.live · reconciled against stardust/migrated -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-cms-app-settings-object-adobedatalayer | A | CMS / app settings object adobeDataLayer | 6/6 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 2 | a-cms-app-settings-object-granite | A | CMS / app settings object Granite | 6/6 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 3 | a-cms-app-settings-object-cq | A | CMS / app settings object CQ | 6/6 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 4 | a-first-party-api-post-rest-v1-delivery | A | first-party API POST /rest/v1/delivery | 1/6 (reach 1/7) | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? | **dead on target (404)** |
| 5 | a-unknown-third-party-host-www-gstatic-com | A | unknown third-party host www.gstatic.com | 1/6 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 6 | a-unknown-third-party-host-jnn-pa-googleapis-com | A | unknown third-party host jnn-pa.googleapis.com | 1/6 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 7 | d-first-party-data-file-get-libs-granite-csrf-token-json | D | first-party data file GET /libs/granite/csrf/token.json | 6/6 (reach 7/7) | data-fed | content | self | pending | sheet-sync | none (sync from the source origin) | **dead on target (404)** |
| 8 | f-form-mmalogin-third-party-2-fields | F | form "mmaLogin" → third-party  (2 fields) | 5/6 | rebuild-native | block | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 9 | f-form-applogin-third-party-2-fields | F | form "appLogin" → third-party  (2 fields) | 1/6 | rebuild-native | block | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 10 | m-modal-trigger-gt-link-overlay-target-outside-dom-at-captur | M | modal trigger gt-link-overlay → target outside DOM at capture | 3/6 | rebuild-native | runtime | self | delivered-by-capture | modal-loader | none | output already carries "https://secure.cpsenergy.com/crportal/#/" |
| 11 | s-site-search-form-content-corporate-en-search-html | S | site search form → /content/corporate/en/search.html | 6/6 (reach 7/7) | index-backed | widget | self | pending | search-index-backed | none (corpus = the migrated pages; second corpora stay out) |  |
| 12 | t-unknown-third-party-host-static-cloudflareinsights-com | T | unknown third-party host static.cloudflareinsights.com | 6/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 13 | t-tag-manager-adobe-launch | T | tag manager: Adobe Launch | 6/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 14 | t-feedback-survey-voc-badge | T | feedback: survey / VoC badge | 6/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 15 | t-analytics-adobe-analytics-experience-cloud-id | T | analytics: Adobe Analytics / Experience Cloud ID | 6/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 16 | t-marketing-ad-retargeting-pixel | T | marketing: ad / retargeting pixel | 6/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 17 | t-analytics-adobe-analytics-experience-cloud-id-first-party- | T | analytics: Adobe Analytics / Experience Cloud ID (first-party subdomain — needs a CNAME on the new host) | 6/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 18 | t-unknown-third-party-host-www-google-com | T | unknown third-party host www.google.com | 1/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 19 | t-unknown-third-party-host-yt3-ggpht-com | T | unknown third-party host yt3.ggpht.com | 1/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 20 | v-iframe-without-src-runtime-injected-embed | V | iframe without src (runtime-injected embed) | 5/6 | embed-passthrough | embed | needs-human-capture | pending | embed-passthrough | resolve the runtime src from a rendered capture |  |
| 21 | v-video-youtube | V | video: YouTube | 1/6 | embed-passthrough | content | self | delivered-by-capture | media-as-url | none (player ids are public) | output already carries "www.youtube.com" |
| 22 | x-sign-in-account-links | X | sign-in / account links | 6/6 | decided-out | — | needs-backend | delivered-by-capture | decided-out | auth / commerce on the new host? | output already carries "https://secure.cpsenergy.com/crportal/#/" |

## Triage

- **Ships autonomously (reproducibility `self`):** 5 row(s) — read-settings, sheet-sync, search-index-backed.
- **One owner decision batch:** 14 row(s) — which tier for the target host; consumer on the migrated pages? · inspect the XHR, add a vendor row · production endpoint; interim capture ships now · which tags run on the new host; property ids · resolve the runtime src from a rendered capture.
- **Already delivered by the capture pipeline:** 3 row(s) — no work.
- **Host-bound on the target:** 2 of 2 probed API paths — the off-origin data work.

## Phases

- **tags** — 8
- **detect** — 5
- **forms** — 2
- **off-origin data** — 1
- **data** — 1
- **interactive** — 1
- **search** — 1
- **embeds** — 1
- **media** — 1
- **register** — 1
