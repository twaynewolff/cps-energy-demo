# Dynamics parity check — https://main--b58953e7--aemcoder.aem.page — 2026-12-17T21:40:19.481Z

Replayed 5 checks over 6 features · pass 5 · fail 0. Flows, not presence.

| feature | class | status | check | result | detail | third-party requests |
|---|---|---|---|---|---|---|
| header site search | S | done | dom-count | PASS | 3 × form[role=search][action$="/content/corporate/en/search.html"] input[name=q] (min 3) |  |
| header site search | S | done | fetch-json | PASS | 200 · 7 rows · keys columns,data,offset,limit,total,:type |  |
| YouTube video (About Us intro) | V | done | video-plays | PASS | iframe/video: true · no <video> · playback requests 9 (ok) | www.youtube.com:200×7 fonts.gstatic.com:200×1 static.doubleclick.net:200×1 googleads.g.doubleclick.net:302×1 googleads.g.doubleclick.net:200×1 www.google.com:200×1 i.ytimg.com:200×1 www.gstatic.com:200×1 yt3.ggpht.com:200×1 www.youtube.com:204×2 jnn-pa.googleapis.com:200×1 |
| Manage My Account sign-in forms | F | interim | dom-count | PASS | 3 × input#username, input[type=password] (min 2) |  |
| no script errors on delivered pages | X | done | no-page-errors | PASS | none on 7 page(s) |  |

## Features without checks

- Adobe Target offers (home) (A) — scaffolded-awaiting-owner · owner: keep personalisation on the new host? interim: the captured default offer ships as content
- tags and analytics (T) — scaffolded-awaiting-owner · owner: which tags, property ids and analytics CNAME go live on the new host; interim: none loaded
