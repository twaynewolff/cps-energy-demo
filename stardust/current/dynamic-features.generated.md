# Dynamic features — detected (2026-12-17T17:00:27.926Z)

Pages probed: /en.html, /en/my-home.html, /en/my-business.html, /en/about-us.html, /en/work-with-us.html, /en/construction-and-renovation.html · settle 5000 ms · width 1440 · reach from 7/7 crawled pages

Evidence only. Every row must receive a disposition in `stardust/dynamic-features.md` (`dynamics-plan.mjs` drafts it).

| id | class | feature | pages | reach | evidence | hint |
|---|---|---|---|---|---|---|
| a-cms-app-settings-object-adobedatalayer | A API / personalisation / settings | CMS / app settings object adobeDataLayer | 6/6 |  |  | settings |
| a-cms-app-settings-object-granite | A API / personalisation / settings | CMS / app settings object Granite | 6/6 |  |  | settings |
| a-cms-app-settings-object-cq | A API / personalisation / settings | CMS / app settings object CQ | 6/6 |  |  | settings |
| a-first-party-api-post-rest-v1-delivery | A API / personalisation / settings | first-party API POST /rest/v1/delivery | 1/6 | 1/7 | POST /rest/v1/delivery?client,sessionId,version → 200 | api |
| a-unknown-third-party-host-www-gstatic-com | A API / personalisation / settings | unknown third-party host www.gstatic.com | 1/6 |  | www.gstatic.com | inspect |
| a-unknown-third-party-host-jnn-pa-googleapis-com | A API / personalisation / settings | unknown third-party host jnn-pa.googleapis.com | 1/6 |  | jnn-pa.googleapis.com | inspect |
| d-first-party-data-file-get-libs-granite-csrf-token-json | D sheet / data file | first-party data file GET /libs/granite/csrf/token.json | 6/6 | 7/7 | GET /libs/granite/csrf/token.json → 200 | data |
| f-form-mmalogin-third-party-2-fields | F form | form "mmaLogin" → third-party  (2 fields) | 5/6 |  | text:username,password:password | forms |
| f-form-applogin-third-party-2-fields | F form | form "appLogin" → third-party  (2 fields) | 1/6 |  | text:appUname,password:appPwrd | forms |
| m-modal-trigger-gt-link-overlay-target-outside-dom-at-captur | M modal / interactive | modal trigger gt-link-overlay → target outside DOM at capture | 3/6 |  | https://www.cpsenergy.com/en/customer-support/outage-center.html?linkvar=QuickLink<br>https://www.cpsenergy.com/en/customer-support/ways-to-pay-my-bill.html?linkvar=QuickLink<br>https://www.cpsenergy.com/en/work-with-us/procurement-and-suppliers.html?linkvar=QuickLink | modal |
| s-site-search-form-content-corporate-en-search-html | S search | site search form → /content/corporate/en/search.html | 6/6 | 7/7 | text:q | search |
| t-unknown-third-party-host-static-cloudflareinsights-com | T tag / consent | unknown third-party host static.cloudflareinsights.com | 6/6 |  | static.cloudflareinsights.com | inspect |
| t-tag-manager-adobe-launch | T tag / consent | tag manager: Adobe Launch | 6/6 |  | assets.adobedtm.com | tags |
| t-feedback-survey-voc-badge | T tag / consent | feedback: survey / VoC badge | 6/6 |  | zn3kagzzd8abzrq83-cpsenergy.siteintercept.qualtrics.com<br>zn8ikq1oprpwuxdyd-cpsenergy.siteintercept.qualtrics.com<br>siteintercept.qualtrics.com | tags |
| t-analytics-adobe-analytics-experience-cloud-id | T tag / consent | analytics: Adobe Analytics / Experience Cloud ID | 6/6 |  | dpm.demdex.net<br>cpsenergy.demdex.net | tags |
| t-marketing-ad-retargeting-pixel | T tag / consent | marketing: ad / retargeting pixel | 6/6 |  | cm.everesttech.net<br>static.doubleclick.net<br>googleads.g.doubleclick.net | tags |
| t-analytics-adobe-analytics-experience-cloud-id-first-party- | T tag / consent | analytics: Adobe Analytics / Experience Cloud ID (first-party subdomain — needs a CNAME on the new host) | 6/6 |  | smetrics.cpsenergy.com | tags |
| t-unknown-third-party-host-www-google-com | T tag / consent | unknown third-party host www.google.com | 1/6 |  | www.google.com | inspect |
| t-unknown-third-party-host-yt3-ggpht-com | T tag / consent | unknown third-party host yt3.ggpht.com | 1/6 |  | yt3.ggpht.com | inspect |
| v-iframe-without-src-runtime-injected-embed | V media | iframe without src (runtime-injected embed) | 6/6 |  | 0×0 | embed-runtime |
| v-video-youtube | V media | video: YouTube | 1/6 |  | www.youtube.com<br>i.ytimg.com<br>https://www.youtube.com/embed/431rIkAgspA?si=Jicwq-biqq9c3EUu&enablejsapi=1&rel=0 | media |
| x-sign-in-account-links | X auth / commerce | sign-in / account links | 6/6 |  | https://www.cpsenergy.com/content/corporate/en/customer-support/manage-my-account.html<br>https://www.cpsenergy.com/content/corporate/en/customer-support/manage-my-account.html?linkvar=footerlink<br>https://www.cpsenergy.com/content/corporate/en/external-sites/cps/sign-up-for-manage-my-account.html?linkvar=footerlink | decided-out |
