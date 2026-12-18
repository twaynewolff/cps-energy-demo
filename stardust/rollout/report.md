# Rollout report — CPS Energy → AEM Edge Delivery (replica, 7 pages)

```
rollout — https://www.cpsenergy.com → aem-eds
Pages       7 total · 7 verified · 0 deployed · 0 pending · 0 content-pending · 0 stale
Templates   6 (landing 1/1 · link-hub 1/1 · tile-hub 2/2 · about 1/1 · promo-hub 1/1 · card-hub 1/1)
Blocks      11 total · 11 converted · 0 pending
Quality     health 100/100 · open P1 0 / P2 0 / P3 0 (7 source-parity P2 informational: no JSON-LD on the source either)
Pixel table prototypes 6/6 PASS at 1440 and 360 · deployed 1440 7/7 (6 PASS + 1 documented override; pixel-only 7/7) · 360 7/7 documented override (pixel-only 7/7) · wide 2560 7/7 — gates/{prototypes,all}-<w>/summary.md
Design      drift not run (advisory)
To deliver  none
Content     0 pages awaiting content track
```

Live origin: https://main--b58953e7--aemcoder.aem.live/ (`/` → `/en`). Preview: https://main--b58953e7--aemcoder.aem.page/

The 360 overrides: the mobile-bar header links live inside `<header>` on EDS, so the content-diff counts two header strings as missing at 360 although they render; accepted per page with the evidence in `stardust/replica/progress.json`. The construction page's 1440 override is documented the same way.

## Site assembly
- Redirects sheet live: 10 rows (7 `.html` → extensionless, `/` and `/index.html` → `/en`, one long-form AEM path).
- Served sitemap 7 urls = coverage; `/nav`, `/footer` noindex. DA block library: 11 blocks, 6 templates.
- Link audit: 245 hrefs, 15 internal all 200; links to pages outside the 7 point at www.cpsenergy.com by design.

## Dynamic parity (preview origin, 5/5 PASS; live origin 4/5 — the search deep link read a header copy cached by the test network before the push; see `stardust/dynamics/parity.json`)
| feature | class | status | check | result | detail |
|---|---|---|---|---|---|
| header site search | S | done | fetch-json | PASS | 200 · 7 rows · keys columns,data,offset,limit,total,:type |
| header site search | S | done | search-query | PASS | 1 results · first: construction & renovation / cps energy · matches the source |
| YouTube video (About Us intro) | V | done | video-plays | PASS | iframe/video: true · no <video> · playback requests 9 (ok) |
| Manage My Account sign-in forms | F | interim | dom-count | PASS | 3 × input#username, input[type=password] (min 2) |
| no script errors on delivered pages | X | done | no-page-errors | PASS | none on 7 page(s) |

## Owner actions
- Sign-in: confirm the production sign-in endpoint for the Manage My Account forms (interim: the forms post to today's CPS Energy endpoint).
- Tags and analytics: choose which tags, property ids and analytics CNAME go live on the new host (interim: none loaded).
- Personalisation: keep Adobe Target offers? (interim: the captured default offer ships as content).
- About Us carries a link to `awsqacms.cpsenergy.com` (a QA host, not public) — copied verbatim from the live page; correct it at the source of truth.
- Pages beyond these 7 still open on www.cpsenergy.com; extend the migration to bring them over.
