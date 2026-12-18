# Learnings — CPS Energy replica (7 pages)

### Import dropped a captured meta description
- failure class: content-loss (metadata)
- evidence: `/en/my-home` shipped with no `<meta name="description">` while the capture (`current/pages/en-my-home-html.json` `.description`) and the live source carry "Use the right tools to lower your energy bill."; found by optimize run-1 (P2 seo/meta-description), not by the content-diff gate
- proposed change: `skills/migrate/reference/content-preservation.md` — assert the metadata block carries Title AND Description whenever the capture has them; `delivery-lint.mjs` to fail a page whose capture has a description and whose metadata block does not
- status: pending

### Long-form AEM paths to in-scope pages stayed absolute
- failure class: path-safety (link localization)
- evidence: my-business "Learn More" → `https://www.cpsenergy.com/content/corporate/en/construction-and-renovation.html?cid=…` (the source 302s it to `/en/construction-and-renovation/`); `redirects.tsv` only held the short `/en/*.html` paths, so `localize-links --check` passed with the link pointing off-site
- proposed change: `skills/rollout/scripts/seed-redirects.mjs` — for AEM sources, add `/content/<site>/<lang>/<page>.html` rows for every delivered page whose long form appears in a captured href
- status: pending

### Test-network edge cache serves stale code after a push
- failure class: verification-environment
- evidence: after pushing `blocks/header/header.js`, curl got the new file from aem.live while the headless browser got a copy cached ~20 min earlier (`cf-cache-status: HIT`, old etag, max-age 7200); admin `/code` and `/cache` purges did not reach it. The aem.page host served the new file
- proposed change: `skills/dynamics/SKILL.md` § Phase 5 — after a code push, compare the browser-received etag with curl's before a live replay; replay on the preview host meanwhile and re-run the live replay before H-report
- status: pending

### Local `aem up` proxies content from an authenticated preview
- failure class: verification-environment
- evidence: `dynamics-check --origin http://localhost:3000` saw 401s from `*.preview.da.live` and no query index; every content-bound check failed locally
- proposed change: `skills/dynamics/SKILL.md` § Phase 5 — replay only on the published origins (aem.page / aem.live), never on the local harness
- status: pending
