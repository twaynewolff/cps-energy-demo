---
id: cps-card-teaser
version: 0.1.0
lifecycle: interim
---

# Cps card teaser

## 1. Requirements

## 2. Rules and reasons

live image-on-top teaser cards (.cps-card.img-on-top in
.flex-teasers): one row per card, equal-height cards, CTA pinned to the bottom,
the whole card clickable through its CTA.
Card roles are read from the content, never from cell positions:
  heading before the picture -> navy banner above the card (home: "How can we help…")
  picture                    -> card image
  heading after the picture  -> card title (14px sapphire)
  paragraph of bold text only -> pre-title (16px bold, about-us)
  paragraph holding one link only -> CTA
  anything else              -> card text
Three rows lay out in thirds (live cols-3), otherwise quarters (live cols-4);
the `thirds` / `quarters` options force either.
Authored nodes are moved into the card slots, never rebuilt.
@param {Element} block the block element
